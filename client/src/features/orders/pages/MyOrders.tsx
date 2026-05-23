import { dummyDashboardOrdersData } from "@/features/orders/assets";
import { cn } from "@/lib/utils";
import {
  CalendarDaysIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  Clock3Icon,
  HomeIcon,
  PackageCheckIcon,
  PackageIcon,
  TruckIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ElementType } from "react";
import { Link } from "react-router-dom";

type OrderStatus = "Placed" | "Out for Delivery" | "Delivered";
type OrderTab = "all" | OrderStatus;

const orderTabs: { value: OrderTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Placed", label: "Placed" },
  { value: "Out for Delivery", label: "Out for Delivery" },
  { value: "Delivered", label: "Delivered" },
];

const statusConfig: Record<
  OrderStatus,
  {
    label: string;
    className: string;
    icon: ElementType;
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


const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));

const formatAddress = (
  address: (typeof dummyDashboardOrdersData)[number]["shippingAddress"],
) =>
  [address.address, address.city, address.state, address.zip]
    .filter(Boolean)
    .join(", ");

const getOrderProgressText = (
  order: (typeof dummyDashboardOrdersData)[number],
) => {
  if (order.status === "Delivered") {
    const deliveredStatus = order.statusHistory.find(
      (item) => item.status === "Delivered",
    );

    return deliveredStatus
      ? `Delivered at ${formatDate(deliveredStatus.timestamp)}`
      : "Delivered";
  }

  if (order.status === "Out for Delivery") {
    return order.deliveryPartner
      ? `Out with ${order.deliveryPartner.name}`
      : "Out for delivery";
  }

  return "Order placed successfully";
};

const MyOrders = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const [activeTab, setActiveTab] = useState<OrderTab>("all");
  const tabsRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const [tabIndicatorStyle, setTabIndicatorStyle] = useState({
    width: 0,
    x: 0,
  });

  const filteredOrders = useMemo(() => {
    if (activeTab === "all") return dummyDashboardOrdersData;

    return dummyDashboardOrdersData.filter(
      (order) => order.status === activeTab,
    );
  }, [activeTab]);

  useEffect(() => {
    const updateTabIndicator = () => {
      if (!tabsRef.current || !activeTabRef.current) return;

      const tabsRect = tabsRef.current.getBoundingClientRect();
      const activeTabRect = activeTabRef.current.getBoundingClientRect();

      setTabIndicatorStyle({
        width: activeTabRef.current.offsetWidth,
        x: activeTabRect.left - tabsRect.left,
      });
    };

    updateTabIndicator();
    window.addEventListener("resize", updateTabIndicator);

    return () => window.removeEventListener("resize", updateTabIndicator);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-app-cream px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav className="mb-6 text-sm" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-app-text-light">
            <li>
              <Link to="/" className="hover:text-app-green" aria-label="Home">
                <HomeIcon className="size-4" />
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4" />
            </li>
            <li className="font-medium text-app-text" aria-current="page">
              My Orders
            </li>
          </ol>
        </nav>

        <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 shadow-sm  sm:flex-row sm:items-end lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-app-orange">
              Order History
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-app-text sm:text-4xl">
              My Orders
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-app-text-light">
              Track active orders and review your completed grocery deliveries.
            </p>
          </div>

          <div className="rounded-2xl bg-app-cream px-4 py-3 text-sm text-app-text-light">
            <span className="font-semibold text-app-text">
              {dummyDashboardOrdersData.length}
            </span>{" "}
            total orders
          </div>
        </div>

        <div className="mb-6 flex justify-center overflow-x-auto no-scrollbar">
          <div
            ref={tabsRef}
            className="relative flex w-full min-w-max gap-3 rounded-full bg-white p-2 shadow-sm md:w-1/2 md:min-w-0"
          >
            <span
              className="absolute top-2 bottom-2 left-0 rounded-full bg-app-green shadow-sm transition-transform duration-300 ease-out"
              style={{
                width: tabIndicatorStyle.width,
                transform: `translateX(${tabIndicatorStyle.x}px)`,
              }}
            />
            {orderTabs.map((tab) => {
              const isActive = activeTab === tab.value;

              return (
                <button
                  key={tab.value}
                  ref={isActive ? activeTabRef : null}
                  className={cn(
                    "relative z-10 flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300",
                    isActive
                      ? "text-white"
                      : "text-app-text-light hover:bg-app-cream hover:text-app-text",
                  )}
                  onClick={() => setActiveTab(tab.value)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="flex min-h-96 flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-sm">
            <PackageCheckIcon className="size-14 text-app-text-light" />
            <h2 className="mt-4 text-2xl font-semibold">No orders found</h2>
            <p className="mt-2 text-sm text-app-text-light">
              There are no orders in this status yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const orderStatus = order.status as OrderStatus;
              const StatusIcon = statusConfig[orderStatus].icon;
              const itemCount = order.items.reduce(
                (total, item) => total + item.quantity,
                0,
              );

              return (
                <article
                  key={order._id}
                  className="rounded-3xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md lg:p-6"
                >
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
                          Ordered on {formatDate(order.createdAt)}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock3Icon className="size-4" />
                          {getOrderProgressText(order)}
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-app-text-light">
                        Deliver to:{" "}
                        <span className="font-medium text-app-text">
                          {formatAddress(order.shippingAddress)}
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
                        <p className="text-sm text-app-text-light">
                          {itemCount} items
                        </p>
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
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
