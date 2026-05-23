import AppLoading from "@/components/ui/AppLoading";
import OrderItemsCard from "@/features/orders/components/OrderItemsCard";
import OrderTimeLine from "@/features/orders/components/OrderTimeLine";
import OrderTrackingHero from "@/features/orders/components/OrderTrackingHero";
import OrderTrackingSidebar from "@/features/orders/components/OrderTrackingSidebar";
import { dummyDashboardOrdersData } from "@/features/orders/assets";
import type { DashboardOrder } from "@/features/orders/components/orderTrackingUtils";
import { ArrowLeftIcon, ChevronRightIcon, HomeIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const OrderTracking = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<DashboardOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timerId = window.setTimeout(() => {
      const currentOrder = dummyDashboardOrdersData.find(
        (item) => item._id === id,
      );

      if (!currentOrder) {
        navigate("/orders");
        return;
      }

      setOrder(currentOrder);
      setLoading(false);
    }, 300);

    return () => window.clearTimeout(timerId);
  }, [id, navigate]);

  const itemCount = useMemo(() => {
    if (!order) return 0;

    return order.items.reduce((total, item) => total + item.quantity, 0);
  }, [order]);

  if (loading) {
    return <AppLoading />;
  }

  if (!order) {
    return null;
  }

  return (
    <div className="min-h-screen bg-app-cream px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav className="mb-5 text-sm" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-app-text-light">
            <li>
              <Link to="/" className="hover:text-app-green" aria-label="Home">
                <HomeIcon className="size-4" />
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4" />
            </li>
            <li>
              <Link to="/orders" className="hover:text-app-green">
                My Orders
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4" />
            </li>
            <li className="font-medium text-app-text" aria-current="page">
              #{order._id.slice(-8).toUpperCase()}
            </li>
          </ol>
        </nav>

        <button
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-app-text-light hover:text-app-green"
          onClick={() => navigate(-1)}
        >
          <ArrowLeftIcon className="size-4" />
          Back
        </button>

        <OrderTrackingHero order={order} itemCount={itemCount} />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-6">
            <OrderTimeLine order={order} />
            <OrderItemsCard
              order={order}
              itemCount={itemCount}
              currency={currency}
            />
          </div>

          <OrderTrackingSidebar order={order} currency={currency} />
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
