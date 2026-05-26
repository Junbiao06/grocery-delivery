import AppLoading from "@/components/ui/AppLoading";
import { dummyAdminDashboardData, statusColors } from "@/features/admin/assets";
import {
  AlertTriangleIcon,
  PackageIcon,
  ShoppingBagIcon,
  TruckIcon,
  UsersIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timerId = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timerId);
  }, []);

  const cards = [
    {
      label: "Total Orders",
      value: dummyAdminDashboardData.totalOrders,
      icon: ShoppingBagIcon,
    },
    {
      label: "Total Users",
      value: dummyAdminDashboardData.totalUsers,
      icon: UsersIcon,
    },
    {
      label: "Total Products",
      value: dummyAdminDashboardData.totalProducts,
      icon: PackageIcon,
    },
    {
      label: "Out of Stock",
      value: dummyAdminDashboardData.outOfStock,
      icon: AlertTriangleIcon,
    },
    {
      label: "Delivery Partners",
      value: dummyAdminDashboardData.totalPartners,
      icon: TruckIcon,
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center text-app-text-light">
        <AppLoading className="size-8" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className="flex justify-between gap-3 rounded-2xl border border-app-border bg-white p-5"
          >
            <div>
              <p className="text-2xl font-semibold text-app-text">
                {card.value}
              </p>
              <p className="text-sm text-app-text-light">{card.label}</p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-xl bg-orange-50 text-app-orange">
              <card.icon className="size-5" />
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-app-border bg-white">
        <div className="flex items-center justify-between border-b border-app-border px-6 py-5">
          <h2 className="text-lg font-semibold text-app-text">Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="text-sm font-medium text-app-orange hover:text-app-orange-dark"
          >
            View All →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-app-cream/50 text-xs font-semibold uppercase text-app-text-light">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Items</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border">
              {dummyAdminDashboardData.recentOrders.map((order) => (
                <tr
                  key={order._id}
                  className="transition-colors hover:bg-zinc-50/50"
                >
                  <td className="px-6 py-4 font-mono text-xs text-app-text-light">
                    #{order._id.slice(-6).toUpperCase()}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-app-text">
                      {order.user.name}
                    </p>
                    <p className="text-xs text-app-text-light">
                      {order.user.email}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-app-text-light">
                    {order.items.length} items
                  </td>
                  <td className="px-6 py-4 font-medium">
                    {currency}
                    {order.total.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        statusColors[order.status] ||
                        "bg-zinc-100 text-zinc-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-app-text-light">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
