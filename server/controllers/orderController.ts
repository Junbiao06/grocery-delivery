// Create Order

import { Request, Response } from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { inngest } from "../inggest/client.js";

const ORDER_STATUSES = [
  "Placed",
  "Assigned",
  "Packed",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const PAYMENT_METHODS = ["cash", "card"];

const isPositiveInteger = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) > 0;

const normalizeOrderItems = (items: any[]) => {
  const itemMap = new Map<string, number>();

  for (const item of items) {
    if (!item || !mongoose.isValidObjectId(item.product)) {
      return { error: "Invalid product id" };
    }

    if (!isPositiveInteger(item.quantity)) {
      return { error: "Quantity must be a positive integer" };
    }

    const productId = item.product.toString();
    itemMap.set(productId, (itemMap.get(productId) || 0) + item.quantity);
  }

  return {
    items: Array.from(itemMap.entries()).map(([product, quantity]) => ({
      product,
      quantity,
    })),
  };
};

// POST /api/orders
export const createOrder = async (req: Request, res: Response) => {
  const { items, shippingAddress, paymentMethod } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "No order items provided" });
  }

  if (!shippingAddress || typeof shippingAddress !== "object") {
    return res.status(400).json({ message: "Shipping address is required" });
  }

  const normalizedPaymentMethod = paymentMethod || "cash";
  if (!PAYMENT_METHODS.includes(normalizedPaymentMethod)) {
    return res.status(400).json({ message: "Invalid payment method" });
  }

  if (normalizedPaymentMethod === "card") {
    return res.status(501).json({ message: "Card payment is not configured" });
  }

  const normalized = normalizeOrderItems(items);
  if (normalized.error || !normalized.items) {
    return res.status(400).json({ message: normalized.error });
  }

  const productIds = normalized.items.map((item) => item.product);
  const products = await Product.find({ _id: { $in: productIds } });

  const productMap: Record<string, (typeof products)[0]> = {};

  products.forEach((product) => {
    productMap[product._id.toString()] = product;
  });

  for (const item of normalized.items) {
    const product = productMap[item.product];
    if (!product) {
      return res
        .status(400)
        .json({ message: `Product not found: ${item.product}` });
    }
    if (item.quantity > product.stock) {
      return res
        .status(400)
        .json({ message: `Insufficient stock for product: ${product.name}` });
    }
  }
  const orderItems = normalized.items.map((item) => {
    const dbProduct = productMap[item.product];
    if (!dbProduct) {
      throw new Error(`Product not found: ${item.product}`);
    }
    return {
      product: dbProduct.id,
      name: dbProduct.name,
      image: dbProduct.image,
      price: dbProduct.price,
      quantity: item.quantity,
      unit: dbProduct.unit,
    };
  });

  const subtotal = orderItems.reduce(
    (acc: number, item: any) => acc + item.price * item.quantity,
    0,
  );

  const deliveryFee = subtotal > 20 ? 0 : 1.99;
  const tax = Math.round(subtotal * 0.07 * 100) / 100;
  const total = Math.round((subtotal + deliveryFee + tax) * 100) / 100;

  const updatedStockItems: { product: string; quantity: number }[] = [];

  try {
    for (const item of normalized.items) {
      const updatedProduct = await Product.findOneAndUpdate(
        { _id: item.product, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
        { new: true },
      );

      if (!updatedProduct) {
        throw new Error(`Insufficient stock for product: ${item.product}`);
      }

      updatedStockItems.push(item);
    }

    const order = await Order.create({
      userId: req.user?.id,
      items: orderItems,
      shippingAddress,
      paymentMethod: normalizedPaymentMethod,
      subtotal,
      deliveryFee,
      tax,
      total,
      isPaid: normalizedPaymentMethod === "cash",
      statusHistory: [{ status: "Placed", note: "Order placed successfully" }],
    });

    try {
      await inngest.send({
        name: "order/created",
        data: {
          orderId: order.id,
        },
      });
    } catch (eventError) {
      console.error("Failed to send order created event:", eventError);
    }

    return res.status(201).json({ order });
  } catch (error: any) {
    await Promise.all(
      updatedStockItems.map((item) =>
        Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        }),
      ),
    );

    if (error.message?.startsWith("Insufficient stock")) {
      return res.status(400).json({ message: error.message });
    }

    throw error;
  }
};

// Get User's Orders
// GET /api/orders
export const getUserOrders = async (req: Request, res: Response) => {
  const { status } = req.query;

  const filter: any = {
    userId: req.user?.id,
    $nor: [
      {
        paymentMethod: "card",
        isPaid: false,
      },
    ],
  };

  if (status && status !== "all") {
    if (!ORDER_STATUSES.includes(status as string)) {
      return res.status(400).json({ message: "Invalid order status" });
    }
    filter.status = status;
  }

  const orders = await Order.find(filter)
    .populate("deliveryPartnerId", "name phone")
    .sort({ createdAt: -1 });

  return res.json({ orders });
};

// Get single order
// GET /api/orders/:id
export const getOrder = async (req: Request, res: Response) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order id" });
  }

  const order = await Order.findOne({
    _id: req.params.id,
    userId: req.user?.id,
  }).populate("deliveryPartnerId", "name phone");
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  return res.json({ order });
};

// Update order status
// PUT /api/orders/:id/status
export const updateOrderStatus = async (req: Request, res: Response) => {
  const { status, note } = req.body;

  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order id" });
  }

  if (!status || !ORDER_STATUSES.includes(status)) {
    return res.status(400).json({ message: "Invalid order status" });
  }

  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = status;
  order.statusHistory = Array.isArray(order.statusHistory)
    ? order.statusHistory
    : [];
  order.statusHistory.push({
    status,
    note: note || `Order status updated to ${status}`,
    timestamp: new Date(),
  });

  await order.save();
  return res.json({ order });
};

// Get all orders (admin)
// GET /api/orders/all
export const getAllOrders = async (req: Request, res: Response) => {
  const { status } = req.query;

  const filter: any = {};
  if (status && status !== "all") {
    if (!ORDER_STATUSES.includes(status as string)) {
      return res.status(400).json({ message: "Invalid order status" });
    }
    filter.status = status;
  }

  const orders = await Order.find(filter)
    .populate("userId", "name email phone")
    .populate("deliveryPartnerId", "name phone")
    .sort({ createdAt: -1 });

  return res.json({ orders });
};

// Get Order Location
// GET /api/orders/:id/location
export const getOrderLocation = async (req: Request, res: Response) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order id" });
  }

  const order = await Order.findOne({
    _id: req.params.id,
    userId: req.user?.id,
  }).select("liveLocation status shippingAddress");

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  return res.json({
    liveLocation: order.liveLocation,
    shippingAddress: order.shippingAddress,
    status: order.status,
  });
};
