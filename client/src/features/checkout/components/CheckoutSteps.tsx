import { cn } from "@/lib/utils";
import {
  ChevronRightIcon,
  CheckIcon,
  CreditCardIcon,
  MapPinIcon,
  type LucideIcon,
} from "lucide-react";
import type { CheckoutStep } from "./checkoutUtils";

const checkoutSteps: {
  value: CheckoutStep;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    value: "address",
    label: "Address",
    description: "Delivery details",
    icon: MapPinIcon,
  },
  {
    value: "payment",
    label: "Payment",
    description: "Payment method",
    icon: CreditCardIcon,
  },
  {
    value: "review",
    label: "Review",
    description: "Final check",
    icon: CheckIcon,
  },
];

interface CheckoutStepsProps {
  step: CheckoutStep;
  onStepChange: (step: CheckoutStep) => void;
}

const CheckoutSteps = ({ step, onStepChange }: CheckoutStepsProps) => {
  const activeStepIndex = checkoutSteps.findIndex((item) => item.value === step);

  return (
    <div className="rounded-3xl bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-stretch">
        {checkoutSteps.map((item, index) => {
          const Icon = item.icon;
          const isActive = item.value === step;
          const isDone = index < activeStepIndex;
          const canVisit = index <= activeStepIndex;

          return (
            <div key={item.value} className="flex flex-1 items-center gap-3">
              <button
                className={cn(
                  "flex min-h-20 flex-1 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition",
                  isActive
                    ? "border-app-green bg-app-cream"
                    : isDone
                      ? "border-app-green/30 bg-white"
                      : "border-app-border bg-white",
                  canVisit
                    ? "cursor-pointer hover:border-app-green hover:bg-app-cream"
                    : "cursor-not-allowed opacity-60",
                )}
                disabled={!canVisit}
                onClick={() => onStepChange(item.value)}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full",
                    isActive
                      ? "bg-white text-app-green ring-1 ring-app-green/30"
                      : isDone
                        ? "bg-app-green text-white"
                        : "bg-app-cream text-app-text-light",
                  )}
                >
                  {isDone ? (
                    <CheckIcon className="size-5" />
                  ) : (
                    <Icon className="size-5" />
                  )}
                </span>

                <span>
                  <span
                    className={cn(
                      "block text-sm font-semibold",
                      isActive || isDone
                        ? "text-app-text"
                        : "text-app-text-light",
                    )}
                  >
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-app-text-light">
                    {item.description}
                  </span>
                </span>
              </button>

              {index < checkoutSteps.length - 1 && (
                <ChevronRightIcon className="hidden size-5 shrink-0 text-app-text-light md:block" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CheckoutSteps;
