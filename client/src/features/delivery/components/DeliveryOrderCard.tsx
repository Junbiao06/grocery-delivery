import type { DashboardOrder } from "@/features/orders/components/orderTrackingUtils";
import {
  formatOrderAddress,
  formatOrderDate,
  getOrderItemCount,
} from "@/features/orders/components/orderTrackingUtils";
import {
  CheckCircleIcon,
  MapPinIcon,
  PackageIcon,
  PhoneIcon,
  XCircleIcon,
} from "lucide-react";

type DeliveryOrderCardProps = {
  order: DashboardOrder;
  tab: "active" | "completed";
  handleUpdateStatus: (orderId: string, status: string) => void;
  setOtpModal: (value: string | null) => void;
  setCancelModal: (value: string | null) => void;
};

const DeliveryOrderCard = ({
  order,
  tab,
  handleUpdateStatus,
  setOtpModal,
  setCancelModal,
}: DeliveryOrderCardProps) => {
  const customerPhone = (order.user as { phone?: string }).phone || "";

  return (
    <article className="rounded-2xl border border-app-border bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-lg font-semibold text-app-text">
              Order #{order._id.slice(-6).toUpperCase()}
            </h2>
            <span className="rounded-full bg-app-cream px-3 py-1 text-xs font-semibold text-app-text-light">
              {order.status}
            </span>
          </div>
          <p className="mt-1 text-sm text-app-text-light">
            {formatOrderDate(order.createdAt)} • {getOrderItemCount(order)}{" "}
            items
          </p>
        </div>

        <p className="text-xl font-semibold text-app-text">
          ${order.total.toFixed(2)}
        </p>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="space-y-3">
          <div className="flex gap-3 rounded-2xl bg-app-cream/60 p-4">
            <MapPinIcon className="mt-0.5 size-5 shrink-0 text-app-orange" />
            <div>
              <p className="text-sm font-semibold text-app-text">
                Delivery Address
              </p>
              <p className="mt-1 text-sm text-app-text-light">
                {formatOrderAddress(order)}
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-2xl bg-app-cream/60 p-4">
            <PackageIcon className="mt-0.5 size-5 shrink-0 text-app-orange" />
            <div>
              <p className="text-sm font-semibold text-app-text">Items</p>
              <p className="mt-1 text-sm text-app-text-light">
                {order.items.map((item) => item.name).join(", ")}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-app-border p-4">
          <p className="text-sm font-semibold text-app-text">Customer</p>
          <div>
            <p className="font-medium text-app-text">{order.user.name}</p>
            <p className="text-sm text-app-text-light">{order.user.email}</p>
          </div>
          <a
            href={`tel:${customerPhone}`}
            className="inline-flex items-center gap-2 rounded-full bg-app-green px-4 py-2 text-sm font-semibold text-white hover:bg-app-green-light"
          >
            <PhoneIcon className="size-4" />
            Call Customer
          </a>
        </div>
      </div>

      {tab === "active" && (
        <div className="mt-5 flex flex-col gap-3 border-t border-app-border pt-5 sm:flex-row sm:justify-end">
          {order.status !== "Out for Delivery" && (
            <button
              className="inline-flex items-center justify-center gap-2 rounded-full bg-app-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-app-orange-dark"
              onClick={() => handleUpdateStatus(order._id, "Out for Delivery")}
            >
              <PackageIcon className="size-4" />
              Start Delivery
            </button>
          )}
          <button
            className="inline-flex items-center justify-center gap-2 rounded-full bg-app-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-app-green-light"
            onClick={() => setOtpModal(order._id)}
          >
            <CheckCircleIcon className="size-4" />
            Complete
          </button>
          <button
            className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
            onClick={() => setCancelModal(order._id)}
          >
            <XCircleIcon className="size-4" />
            Cancel
          </button>
        </div>
      )}
    </article>
  );
};

export default DeliveryOrderCard;
