import AppLoading from "@/components/ui/AppLoading";
import CancelModal from "@/features/delivery/components/CancelModal";
import DeliveryOrderCard from "@/features/delivery/components/DeliveryOrderCard";
import OtpModal from "@/features/delivery/components/OtpModal";
import { dummyDashboardOrdersData } from "@/features/orders/assets";
import type { DashboardOrder } from "@/features/orders/components/orderTrackingUtils";
import { NavigationIcon, PackageIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

const DeliveryDashboard = () => {
  const [orders, setOrders] = useState<DashboardOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"active" | "completed">("active");
  const [tracking, setTracking] = useState(false);
  const [otpModal, setOtpModal] = useState<string | null>(null);
  const [otp, setOtp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [cancelModal, setCancelModal] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState("");

  useEffect(() => {
    setLoading(true);
    setOrders(dummyDashboardOrdersData);

    const timerId = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(timerId);
  }, []);

  const visibleOrders = useMemo(() => {
    if (tab === "completed") {
      return orders.filter((order) => order.status === "Delivered");
    }

    return orders.filter((order) => order.status !== "Delivered");
  }, [orders, tab]);

  const handleUpdateStatus = (orderId: string, status: string) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order._id === orderId ? { ...order, status } : order,
      ),
    );
  };

  const handleComplete = () => {
    if (!otpModal || !otp) return;
    setSubmitting(true);

    window.setTimeout(() => {
      handleUpdateStatus(otpModal, "Delivered");
      setSubmitting(false);
      setOtpModal(null);
      setOtp("");
      toast.success("Delivery completed");
    }, 600);
  };

  const handleCancel = () => {
    if (!cancelModal) return;
    setSubmitting(true);

    window.setTimeout(() => {
      handleUpdateStatus(cancelModal, "Cancelled");
      setSubmitting(false);
      setCancelModal(null);
      setCancelReason("");
      toast.success("Delivery cancelled");
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {(["active", "completed"] as const).map((item) => (
          <button
            key={item}
            className={`rounded-xl px-4 py-2 text-sm font-medium ${
              tab === item
                ? "bg-app-green text-white"
                : "border border-app-border bg-white text-app-text-light hover:bg-app-cream"
            }`}
            onClick={() => setTab(item)}
          >
            {item === "active" ? "Active" : "Completed"}
          </button>
        ))}

        <div className="ml-auto">
          <button
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium ${
              tracking
                ? "bg-green-600 text-white"
                : "border border-app-border bg-white text-app-text-light hover:bg-app-cream"
            }`}
            onClick={() => setTracking((value) => !value)}
          >
            <NavigationIcon
              className={`size-3.5 ${tracking ? "animate-pulse" : ""}`}
            />
            {tracking ? "Sharing Location" : "Share Location"}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-80 items-center justify-center text-app-text-light">
          <AppLoading className="size-8" />
        </div>
      ) : visibleOrders.length === 0 ? (
        <div className="rounded-2xl border border-app-border bg-white py-16 text-center">
          <PackageIcon className="mx-auto mb-3 size-12 text-app-border" />
          <p className="mb-1 text-lg font-semibold text-app-text">
            No {tab} deliveries
          </p>
          <p className="text-sm text-app-text-light">
            {tab === "active"
              ? "You'll see new assignments here"
              : "Completed deliveries will appear here"}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleOrders.map((order) => (
            <DeliveryOrderCard
              key={order._id}
              order={order}
              tab={tab}
              handleUpdateStatus={handleUpdateStatus}
              setOtpModal={setOtpModal}
              setCancelModal={setCancelModal}
            />
          ))}
        </div>
      )}

      {otpModal && (
        <OtpModal
          otp={otp}
          setOtp={setOtp}
          setOtpModal={setOtpModal}
          handleComplete={handleComplete}
          submitting={submitting}
        />
      )}

      {cancelModal && (
        <CancelModal
          cancelReason={cancelReason}
          setCancelReason={setCancelReason}
          setCancelModal={setCancelModal}
          handleCancel={handleCancel}
          submitting={submitting}
        />
      )}
    </div>
  );
};

export default DeliveryDashboard;
