import crypto from "crypto";
import { inngest } from "../client.js";
import DeliveryPartner from "../../models/DeliveryPartner.js";
import Order from "../../models/Order.js";

const ACTIVE_DELIVERY_STATUSES = ["Assigned", "Packed", "Out for Delivery"];

const generateDeliveryOtp = () => crypto.randomInt(100000, 1000000).toString();

export const autoAssignRider = inngest.createFunction(
  {
    id: "auto-assign-rider",
    name: "Auto Assign Rider",
    triggers: [{ event: "order/created" }],
  },
  async ({ event, step }) => {
    const { orderId } = event.data;

    if (!orderId) {
      return {
        skipped: true,
        reason: "Missing orderId",
      };
    }

    const order = await step.run("fetch-order", async () => {
      return await Order.findById(orderId);
    });

    if (!order) {
      return {
        skipped: true,
        reason: "Order not found",
        orderId,
      };
    }

    if (order.deliveryPartnerId) {
      return {
        skipped: true,
        reason: "Order already assigned",
        orderId,
        deliveryPartnerId: order.deliveryPartnerId.toString(),
      };
    }

    if (order.status !== "Placed") {
      return {
        skipped: true,
        reason: "Order is not assignable",
        orderId,
        status: order.status,
      };
    }

    const partners = await step.run("fetch-active-riders", async () => {
      return await DeliveryPartner.find({ isActive: true })
        .select("_id name")
        .sort({ createdAt: 1 })
        .lean();
    });

    if (partners.length === 0) {
      return {
        skipped: true,
        reason: "No active delivery partners",
        orderId,
      };
    }

    const activeOrderCounts = await step.run(
      "fetch-active-rider-order-counts",
      async () => {
        return await Order.aggregate([
          {
            $match: {
              deliveryPartnerId: { $ne: null },
              status: { $in: ACTIVE_DELIVERY_STATUSES },
            },
          },
          {
            $group: {
              _id: "$deliveryPartnerId",
              count: { $sum: 1 },
            },
          },
        ]);
      },
    );

    const activeCountByPartnerId = new Map<string, number>(
      activeOrderCounts.map((item) => [item._id.toString(), item.count]),
    );

    const selectedPartner = partners.reduce((currentBest, partner) => {
      const currentBestCount =
        activeCountByPartnerId.get(currentBest._id.toString()) || 0;
      const partnerCount =
        activeCountByPartnerId.get(partner._id.toString()) || 0;

      return partnerCount < currentBestCount ? partner : currentBest;
    }, partners[0]);

    const assignedOrder = await step.run("assign-rider", async () => {
      return await Order.findOneAndUpdate(
        {
          _id: orderId,
          deliveryPartnerId: null,
          status: "Placed",
        },
        {
          $set: {
            deliveryPartnerId: selectedPartner._id,
            deliveryOtp: order.deliveryOtp || generateDeliveryOtp(),
            status: "Assigned",
          },
          $push: {
            statusHistory: {
              status: "Assigned",
              note: `Auto assigned to ${selectedPartner.name}`,
              timestamp: new Date(),
            },
          },
        },
        { new: true },
      );
    });

    if (!assignedOrder) {
      return {
        skipped: true,
        reason: "Order changed before assignment",
        orderId,
      };
    }

    return {
      status: "Assigned",
      orderId: assignedOrder.id,
      deliveryPartnerId: selectedPartner._id.toString(),
      deliveryPartnerName: selectedPartner.name,
    };
  },
);
