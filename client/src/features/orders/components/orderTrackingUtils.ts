import { dummyDashboardOrdersData } from "@/features/orders/assets";

export type DashboardOrder = (typeof dummyDashboardOrdersData)[number];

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

export const formatOrderAddress = (order: DashboardOrder) =>
  [
    order.shippingAddress.address,
    order.shippingAddress.city,
    order.shippingAddress.state,
    order.shippingAddress.zip,
  ]
    .filter(Boolean)
    .join(", ");

export const getOrderStatusColor = (status: string) => {
  if (status === "Delivered") return "bg-green-50 text-green-700";
  if (status === "Out for Delivery") return "bg-blue-50 text-blue-700";
  return "bg-amber-50 text-amber-700";
};
