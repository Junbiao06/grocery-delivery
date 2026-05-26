import AppLoading from "@/components/ui/AppLoading";
import {
  dummyDeliveryPartnerData,
  statusColors,
} from "@/features/admin/assets";
import { dummyDashboardOrdersData } from "@/features/orders/assets";
import type { DashboardOrder } from "@/features/orders/components/orderTrackingUtils";
import type { DeliveryPartner } from "@/types";
import { TruckIcon } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const statusOptions = [
  "Placed",
  "Confirmed",
  "Assigned",
  "Packed",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const AdminOrders = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const [orders, setOrders] = useState<DashboardOrder[]>([]);
  const [partners] = useState<DeliveryPartner[]>(dummyDeliveryPartnerData);
  const [loading, setLoading] = useState(true);
  const [assignModal, setAssignModal] = useState<string | null>(null);
  const [selectedPartner, setSelectedPartner] = useState("");

  useEffect(() => {
    setOrders(dummyDashboardOrdersData);

    const timerId = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timerId);
  }, []);

  const handleStatusChange = (id: string, newStatus: string) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order._id === id ? { ...order, status: newStatus } : order,
      ),
    );
  };

  const handleAssign = () => {
    if (!assignModal || !selectedPartner) return;

    const partner = partners.find((item) => item._id === selectedPartner);
    if (!partner) return;

    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order._id === assignModal
          ? {
              ...order,
              status: "Assigned",
              deliveryPartner: partner,
            }
          : order,
      ),
    );
    toast.success("Delivery partner assigned");
    setAssignModal(null);
    setSelectedPartner("");
  };

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center text-app-text-light">
        <AppLoading className="size-8" />
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-app-border bg-white shadow-sm">
        <div className="border-b border-app-border px-6 py-5">
          <h2 className="text-xl font-semibold text-app-text">Orders</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-app-cream/50 text-xs font-semibold uppercase text-app-text-light">
              <tr>
                <th className="px-6 py-4">Order Details</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Delivery Partner</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border">
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="transition-colors hover:bg-zinc-50/50"
                >
                  <td className="px-6 py-4">
                    <p className="font-semibold text-app-text">
                      #{order._id.slice(-6).toUpperCase()}
                    </p>
                    <p className="text-xs text-app-text-light">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-app-text">
                      {order.user.name}
                    </p>
                    <p className="text-xs text-app-text-light">
                      {order.user.email}
                    </p>
                  </td>
                  <td className="px-6 py-4 font-medium">
                    {currency}
                    {order.total.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    {order.deliveryPartner ? (
                      <div className="flex items-center gap-2">
                        <div className="flex size-6 items-center justify-center rounded-full bg-app-green">
                          <span className="text-[10px] font-semibold text-white">
                            {order.deliveryPartner.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-app-text">
                            {order.deliveryPartner.name}
                          </p>
                          <p className="text-[10px] text-app-text-light">
                            {order.deliveryPartner.phone}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <button
                        className="flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
                        onClick={() => {
                          setAssignModal(order._id);
                          setSelectedPartner("");
                        }}
                      >
                        <TruckIcon className="size-3" />
                        Assign
                      </button>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      className={`cursor-pointer rounded-lg border-r-8 border-transparent px-3 py-1.5 text-xs font-semibold outline-none ${
                        statusColors[order.status] ||
                        "bg-zinc-100 text-zinc-800"
                      }`}
                      onChange={(event) =>
                        handleStatusChange(order._id, event.target.value)
                      }
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {assignModal && (
        <>
          <div
            className="fixed inset-0 z-50 bg-app-cream/80 backdrop-blur"
            onClick={() => setAssignModal(null)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
              <h3 className="mb-4 text-lg font-semibold text-app-green">
                Assign Delivery Partner
              </h3>

              <div className="mb-5 max-h-60 space-y-2 overflow-y-auto">
                {partners.map((partner) => (
                  <label
                    key={partner._id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors ${
                      selectedPartner === partner._id
                        ? "border-app-green bg-app-green/5"
                        : "border-app-border hover:bg-app-cream"
                    }`}
                  >
                    <input
                      type="radio"
                      name="partner"
                      value={partner._id}
                      checked={selectedPartner === partner._id}
                      className="accent-app-green"
                      onChange={() => setSelectedPartner(partner._id)}
                    />
                    <div className="flex size-8 items-center justify-center rounded-full bg-app-green">
                      <span className="text-xs font-semibold text-white">
                        {partner.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-app-text">
                        {partner.name}
                      </p>
                      <p className="text-xs capitalize text-app-text-light">
                        {partner.vehicleType} • {partner.phone}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  className="flex-1 rounded-xl bg-zinc-100 py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-200"
                  onClick={() => setAssignModal(null)}
                >
                  Cancel
                </button>
                <button
                  className="flex-1 rounded-xl bg-app-green py-2.5 text-sm font-medium text-white hover:bg-app-green-light disabled:opacity-50"
                  disabled={!selectedPartner}
                  onClick={handleAssign}
                >
                  Assign
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default AdminOrders;
