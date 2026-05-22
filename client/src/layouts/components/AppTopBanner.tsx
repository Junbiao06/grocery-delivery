import { TruckIcon, XIcon, ZapIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const bannerMessages = [
  {
    text: "Free delivery on orders above $20",
    icon: <TruckIcon className="size-4 shrink-0 text-blue-300 fill-blue-700" />,
  },
  {
    text: "Farm-fresh produce delivered daily",
    icon: (
      <ZapIcon className="size-4 shrink-0 text-yellow-100 fill-yellow-400" />
    ),
  },
];

const AppTopBanner = () => {
  const [bannerVisible, setBannerVisible] = useState(
    () => sessionStorage.getItem("bannerVisible") !== "false",
  );

  if (!bannerVisible) return null;

  const [activeIndex, setActiveIndex] = useState(
    Math.floor(Math.random() * bannerMessages.length),
  );
  const nextIndex = (activeIndex + 1) % bannerMessages.length;
  const activeBanner = bannerMessages[activeIndex];
  const nextBanner = bannerMessages[nextIndex];

  const [isMoving, setIsMoving] = useState(false);
  useEffect(() => {
    if (!bannerVisible || isMoving) return;

    const timerId = window.setTimeout(() => {
      setIsMoving(true);
    }, 3000);

    return () => window.clearTimeout(timerId);
  }, [bannerVisible, activeIndex, isMoving]);

  const dismissBanner = () => {
    setBannerVisible(false);
    sessionStorage.setItem("bannerVisible", "false");
  };

  const handleMoveEnd = () => {
    if (!isMoving) return;

    setActiveIndex(nextIndex);
    setIsMoving(false);
  };

  if (!bannerVisible) return null;

  return (
    <div className="relative h-10 overflow-hidden bg-linear-to-r from-app-green via-emerald-800 to-app-green text-white text-md sm:text-lg">
      <div
        onTransitionEnd={handleMoveEnd}
        className={cn(
          "flex flex-col",
          isMoving
            ? "translate-y-0 transition-transform duration-500"
            : "-translate-y-10",
        )}
      >
        <div className="flex h-10 items-center justify-center gap-x-2 px-8">
          {nextBanner.icon}
          <span className="truncate">{nextBanner.text}</span>
        </div>

        <div className="flex h-10 items-center justify-center gap-x-2 px-8">
          {activeBanner.icon}
          <span className="truncate">{activeBanner.text}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={dismissBanner}
        className="absolute right-2 top-1/2 -translate-y-1/2"
      >
        <XIcon className="size-4" />
      </button>
    </div>
  );
};

export default AppTopBanner;
