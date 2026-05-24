import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import type { OrderTab } from "./orderTrackingUtils";

export const orderTabs: { value: OrderTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Placed", label: "Placed" },
  { value: "Out for Delivery", label: "Out for Delivery" },
  { value: "Delivered", label: "Delivered" },
];

interface OrderStatusTabsProps {
  activeTab: OrderTab;
  onChange: (tab: OrderTab) => void;
}

const OrderStatusTabs = ({ activeTab, onChange }: OrderStatusTabsProps) => {
  const tabsRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({
    width: 0,
    x: 0,
  });

  useEffect(() => {
    const updateIndicator = () => {
      if (!tabsRef.current || !activeTabRef.current) return;

      const tabsRect = tabsRef.current.getBoundingClientRect();
      const activeTabRect = activeTabRef.current.getBoundingClientRect();

      setIndicatorStyle({
        width: activeTabRef.current.offsetWidth,
        x: activeTabRect.left - tabsRect.left,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);

    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeTab]);

  return (
    <div className="mb-6 flex justify-center overflow-x-auto no-scrollbar">
      <div
        ref={tabsRef}
        className="relative flex w-full min-w-max gap-3 rounded-full bg-white p-2 shadow-sm md:w-1/2 md:min-w-0"
      >
        <span
          className="absolute top-2 bottom-2 left-0 rounded-full bg-app-green shadow-sm transition-transform duration-300 ease-out"
          style={{
            width: indicatorStyle.width,
            transform: `translateX(${indicatorStyle.x}px)`,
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
              onClick={() => onChange(tab.value)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OrderStatusTabs;
