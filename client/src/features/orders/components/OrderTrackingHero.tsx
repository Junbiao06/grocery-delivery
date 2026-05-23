import { cn } from "@/lib/utils";
import {
  CalendarDaysIcon,
  CheckCircle2Icon,
  PackageIcon,
  TruckIcon,
} from "lucide-react";
import {
  formatOrderDate,
  getOrderStatusColor,
  type DashboardOrder,
} from "./orderTrackingUtils";

interface OrderTrackingHeroProps {
  order: DashboardOrder;
  itemCount: number;
}

const OrderTrackingHero = ({ order, itemCount }: OrderTrackingHeroProps) => {
  return (
    <section className="mb-6 rounded-3xl bg-white p-5 shadow-sm lg:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-app-orange">
            Order Tracking
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-app-text sm:text-4xl">
            #{order._id.slice(-8).toUpperCase()}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-app-text-light">
            <span className="inline-flex items-center gap-2">
              <CalendarDaysIcon className="size-4" />
              Ordered {formatOrderDate(order.createdAt)}
            </span>
            <span className="inline-flex items-center gap-2">
              <PackageIcon className="size-4" />
              {itemCount} items
            </span>
          </div>
        </div>

        <span
          className={cn(
            "inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold",
            getOrderStatusColor(order.status),
          )}
        >
          {order.status === "Delivered" ? (
            <CheckCircle2Icon className="size-4" />
          ) : order.status === "Out for Delivery" ? (
            <TruckIcon className="size-4" />
          ) : (
            <PackageIcon className="size-4" />
          )}
          {order.status}
        </span>
      </div>
    </section>
  );
};

export default OrderTrackingHero;
