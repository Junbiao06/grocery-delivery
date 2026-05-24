import { dummyDeliveryPartnerData } from "@/features/admin/assets";
import type { DeliveryPartner } from "@/types";
import { LogOutIcon, TruckIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

const DeliveryLayout = () => {
  const navigate = useNavigate();
  const [partner, setPartner] = useState<DeliveryPartner | null>(null);

  useEffect(() => {
    setPartner(dummyDeliveryPartnerData[0]);
  }, []);

  if (!partner) return null;

  return (
    <div className="min-h-screen bg-app-cream">
      <header className="sticky top-0 z-40 border-b border-app-border bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <TruckIcon className="size-6 text-app-green" />
            <span className="text-lg font-semibold text-app-green">
              Instacart Delivery
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-app-text-light">
              {partner.name}
            </span>
            <button
              className="rounded-lg p-2 text-zinc-500 hover:bg-red-50 hover:text-red-500"
              onClick={() => navigate("/delivery/login")}
            >
              <LogOutIcon className="size-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DeliveryLayout;
