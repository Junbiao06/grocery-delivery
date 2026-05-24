import AppBreadcrumb from "@/components/ui/AppBreadcrumb";
import { dummyDashboardOrdersData } from "@/features/orders/assets";
import MyOrderCard from "@/features/orders/components/MyOrderCard";
import MyOrdersHero from "@/features/orders/components/MyOrdersHero";
import OrdersEmptyState from "@/features/orders/components/OrdersEmptyState";
import OrderStatusTabs from "@/features/orders/components/OrderStatusTabs";
import type { OrderTab } from "@/features/orders/components/orderTrackingUtils";
import { useMemo, useState } from "react";

const MyOrders = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const [activeTab, setActiveTab] = useState<OrderTab>("all");

  const filteredOrders = useMemo(() => {
    if (activeTab === "all") return dummyDashboardOrdersData;

    return dummyDashboardOrdersData.filter(
      (order) => order.status === activeTab,
    );
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-app-cream px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AppBreadcrumb className="mb-6" items={[{ label: "My Orders" }]} />

        <MyOrdersHero totalOrders={dummyDashboardOrdersData.length} />

        <OrderStatusTabs activeTab={activeTab} onChange={setActiveTab} />

        {filteredOrders.length === 0 ? (
          <OrdersEmptyState />
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <MyOrderCard
                key={order._id}
                order={order}
                currency={currency}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
