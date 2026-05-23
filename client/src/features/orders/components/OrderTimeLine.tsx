import { cn } from "@/lib/utils";
import {
  CheckIcon,
  ClockIcon,
  PackageIcon,
  TruckIcon,
  type LucideIcon,
} from "lucide-react";
import {
  formatOrderDate,
  trackingSteps,
  type DashboardOrder,
} from "./orderTrackingUtils";

const statusIcons: Record<string, LucideIcon> = {
  Placed: ClockIcon,
  Confirmed: CheckIcon,
  Assigned: TruckIcon,
  Packed: PackageIcon,
  "Out for Delivery": TruckIcon,
  Delivered: CheckIcon,
};

interface OrderTimeLineProps {
  order: DashboardOrder;
}

const OrderTimeLine = ({ order }: OrderTimeLineProps) => {
  const currentIndex = trackingSteps.indexOf(order.status);

  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm lg:p-8">
      <h2 className="mb-6 text-2xl font-semibold text-app-green">
        Delivery Progress
      </h2>

      <div>
        {trackingSteps.map((status, index) => {
          const Icon = statusIcons[status] || PackageIcon;
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const historyEntry = order.statusHistory.find(
            (item) => item.status === status,
          );

          return (
            <div key={status} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full",
                    isCompleted
                      ? "bg-app-green text-white"
                      : "bg-app-cream text-app-text-light",
                    isCurrent && "ring-4 ring-app-green/20",
                  )}
                >
                  <Icon className="size-4" />
                </div>

                {index < trackingSteps.length - 1 && (
                  <div
                    className={cn(
                      "h-12 w-0.5",
                      index < currentIndex ? "bg-app-green" : "bg-app-border",
                    )}
                  />
                )}
              </div>

              <div className="pb-6">
                <p
                  className={cn(
                    "text-sm font-semibold",
                    isCompleted ? "text-app-green" : "text-app-text-light",
                  )}
                >
                  {status}
                </p>
                {historyEntry && (
                  <p className="mt-0.5 text-xs text-app-text-light">
                    {formatOrderDate(historyEntry.timestamp)}
                  </p>
                )}
                {historyEntry?.note && (
                  <p className="mt-1 text-xs text-app-text-light">
                    {historyEntry.note}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OrderTimeLine;
