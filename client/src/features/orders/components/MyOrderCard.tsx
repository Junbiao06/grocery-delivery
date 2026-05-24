import { cn } from "@/lib/utils";
import {
  CalendarDaysIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  Clock3Icon,
  PackageIcon,
  TruckIcon,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  formatOrderDate,
  formatShippingAddress,
  getOrderItemCount,
  getOrderProgressText,
  type DashboardOrder,
  type OrderStatus,
} from "./orderTrackingUtils";

const statusConfig: Record<
  OrderStatus,
  {
    label: string;
    className: string;
    icon: LucideIcon;
  }
> = {
  Placed: {
    label: "Placed",
    className: "bg-amber-50 text-amber-700",
    icon: PackageIcon,
  },
  "Out for Delivery": {
    label: "Out for Delivery",
    className: "bg-blue-50 text-blue-700",
    icon: TruckIcon,
  },
  Delivered: {
    label: "Delivered",
    className: "bg-green-50 text-green-700",
    icon: CheckCircle2Icon,
  },
};

interface MyOrderCardProps {
  order: DashboardOrder;
  currency: string;
}

const MyOrderCard = ({ order, currency }: MyOrderCardProps) => {
  const orderStatus = order.status as OrderStatus;
  const StatusIcon = statusConfig[orderStatus].icon;
  const itemCount = getOrderItemCount(order);

  return (
    <article className="rounded-3xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md lg:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-semibold text-app-text">
              #{order._id.slice(-8).toUpperCase()}
            </h2>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                statusConfig[orderStatus].className,
              )}
            >
              <StatusIcon className="size-3.5" />
              {statusConfig[orderStatus].label}
            </span>
          </div>

          <div className="grid gap-3 text-sm text-app-text-light sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <CalendarDaysIcon className="size-4" />
              Ordered on {formatOrderDate(order.createdAt)}
            </div>
            <div className="flex items-center gap-2">
              <Clock3Icon className="size-4" />
              {getOrderProgressText(order)}
            </div>
          </div>

          <p className="mt-3 text-sm text-app-text-light">
            Deliver to:{" "}
            <span className="font-medium text-app-text">
              {formatShippingAddress(order.shippingAddress)}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-3">
            {order.items.slice(0, 3).map((item) => (
              <img
                key={item._id}
                src={item.image}
                alt={item.name}
                className="size-12 rounded-full border-2 border-white bg-app-cream object-cover"
              />
            ))}
          </div>
          <div className="text-right">
            <p className="text-sm text-app-text-light">{itemCount} items</p>
            <p className="text-lg font-semibold text-app-text">
              {currency}
              {order.total.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-app-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {order.items.map((item) => (
            <span
              key={`${order._id}-${item._id}`}
              className="rounded-full bg-app-cream px-3 py-1 text-xs font-semibold text-app-text-light"
            >
              {item.name} × {item.quantity}
            </span>
          ))}
        </div>

        <Link
          to={`/orders/${order._id}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-app-text px-5 py-2.5 text-sm font-semibold text-white hover:bg-app-green"
        >
          View Details
          <ChevronRightIcon className="size-4" />
        </Link>
      </div>
    </article>
  );
};

export default MyOrderCard;
