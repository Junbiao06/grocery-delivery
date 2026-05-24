import type { Address, CartItem } from "@/types";
import { CheckIcon, ChevronLeftIcon, TruckIcon } from "lucide-react";
import {
  formatCheckoutAddress,
  type CheckoutStep,
  type PaymentMethod,
} from "./checkoutUtils";

interface CheckoutReviewProps {
  address: Address;
  items: CartItem[];
  handlePlaceOrder: () => void;
  loading: boolean;
  total: number;
  paymentMethod: PaymentMethod;
  setStep: (step: CheckoutStep) => void;
}

const CheckoutReview = ({
  address,
  items,
  handlePlaceOrder,
  loading,
  total,
  paymentMethod,
  setStep,
}: CheckoutReviewProps) => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm lg:p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-app-green">
        <CheckIcon className="size-5" />
        Review Your Order
      </h2>

      <button
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-app-text-light hover:text-app-green"
        onClick={() => setStep("payment")}
      >
        <ChevronLeftIcon className="size-4" />
        Back
      </button>

      <div className="mb-5 rounded-2xl bg-app-cream p-4">
        <div className="mb-2 flex items-center gap-2">
          <TruckIcon className="size-4 text-app-green" />
          <span className="text-sm font-semibold text-app-green">
            Delivery Address
          </span>
        </div>
        <p className="text-sm text-app-text-light">
          {address.label} — {formatCheckoutAddress(address)}
        </p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-app-text-light">
          Payment:{" "}
          {paymentMethod === "card" ? "Credit / Debit Card" : "Cash on Delivery"}
        </p>
      </div>

      <div className="mb-5 space-y-3">
        {items.map((item) => (
          <div key={item.product._id} className="flex items-center gap-3">
            <img
              src={item.product.image}
              alt={item.product.name}
              className="size-12 rounded-xl bg-app-cream object-cover"
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-app-green">
                {item.product.name}
              </p>
              <p className="text-xs text-app-text-light">Qty: {item.quantity}</p>
            </div>
            <span className="text-sm font-semibold">
              {currency}
              {(item.product.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={handlePlaceOrder}
        disabled={loading}
        className="w-full rounded-full bg-app-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-app-orange-dark active:scale-[0.98] disabled:opacity-60"
      >
        {loading
          ? "Placing Order..."
          : `Place Order — ${currency}${total.toFixed(2)}`}
      </button>
    </div>
  );
};

export default CheckoutReview;
