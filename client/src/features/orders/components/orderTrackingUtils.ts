import { dummyDashboardOrdersData } from "@/features/orders/assets";

export type DashboardOrder = (typeof dummyDashboardOrdersData)[number];
export type OrderStatus = "Placed" | "Out for Delivery" | "Delivered";
export type OrderTab = "all" | OrderStatus;

export const trackingSteps = [
  "Placed",
  "Confirmed",
  "Assigned",
  "Packed",
  "Out for Delivery",
  "Delivered",
];

export const formatOrderDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));

export const formatShippingAddress = (
  address: DashboardOrder["shippingAddress"],
) =>
  [
    address.address,
    address.city,
    address.state,
    address.zip,
  ]
    .filter(Boolean)
    .join(", ");

export const formatOrderAddress = (order: DashboardOrder) =>
  formatShippingAddress(order.shippingAddress);

export const getOrderStatusColor = (status: string) => {
  if (status === "Delivered") return "bg-green-50 text-green-700";
  if (status === "Out for Delivery") return "bg-blue-50 text-blue-700";
  return "bg-amber-50 text-amber-700";
};

export const getOrderItemCount = (order: DashboardOrder) =>
  order.items.reduce((total, item) => total + item.quantity, 0);

export const getOrderProgressText = (order: DashboardOrder) => {
  if (order.status === "Delivered") {
    const deliveredStatus = order.statusHistory.find(
      (item) => item.status === "Delivered",
    );

    return deliveredStatus
      ? `Delivered at ${formatOrderDate(deliveredStatus.timestamp)}`
      : "Delivered";
  }

  if (order.status === "Out for Delivery") {
    return order.deliveryPartner
      ? `Out with ${order.deliveryPartner.name}`
      : "Out for delivery";
  }

  return "Order placed successfully";
};
