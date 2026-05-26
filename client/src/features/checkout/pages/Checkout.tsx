import AppBreadcrumb from "@/components/ui/AppBreadcrumb";
import { dummyAddressData } from "@/features/addresses/assets";
import CheckoutAddress from "@/features/checkout/components/CheckoutAddress";
import CheckoutPayment from "@/features/checkout/components/CheckoutPayment";
import CheckoutReview from "@/features/checkout/components/CheckoutReview";
import CheckoutSummary from "@/features/checkout/components/CheckoutSummary";
import CheckoutSteps from "@/features/checkout/components/CheckoutSteps";
import {
  getCheckoutTotals,
  type CheckoutStep,
  type PaymentMethod,
} from "@/features/checkout/components/checkoutUtils";
import { useCartStore } from "@/stores/cartStore";
import type { Address } from "@/types";
import { ArrowLeftIcon, ShoppingBagIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

const Checkout = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore(
    useShallow((state) => ({
      items: state.items,
      clearCart: state.clearCart,
    })),
  );
  const [step, setStep] = useState<CheckoutStep>("address");
  const [address, setAddress] = useState<Address | null>(
    dummyAddressData.find((item) => item.isDefault) || dummyAddressData[0] || null,
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [loading, setLoading] = useState(false);

  const totals = useMemo(() => getCheckoutTotals(items), [items]);

  const handlePlaceOrder = () => {
    setLoading(true);

    window.setTimeout(() => {
      clearCart();
      setLoading(false);
      navigate("/orders");
    }, 700);
  };

  return (
    <div className="min-h-screen bg-app-cream px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AppBreadcrumb className="mb-6" items={[{ label: "Checkout" }]} />

        <button
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-app-text-light hover:text-app-green"
          onClick={() => navigate(-1)}
        >
          <ArrowLeftIcon className="size-4" />
          Back
        </button>

        <div className="mb-6 rounded-3xl bg-white p-5 shadow-sm lg:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-app-orange">
            Secure Checkout
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-app-text sm:text-4xl">
            Checkout
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-app-text-light">
            Confirm your delivery address, payment method, and order details.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="flex min-h-96 flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-sm">
            <ShoppingBagIcon className="size-14 text-app-text-light" />
            <h2 className="mt-4 text-2xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 text-sm text-app-text-light">
              Add groceries to your cart before checkout.
            </p>
            <Link
              to="/products"
              className="mt-6 rounded-full bg-app-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-app-green-light"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_0.42fr]">
            <div className="space-y-6">
              <CheckoutSteps step={step} onStepChange={setStep} />

              {step === "address" && (
                <CheckoutAddress
                  addresses={dummyAddressData}
                  address={address}
                  setAddress={setAddress}
                  setStep={setStep}
                />
              )}

              {step === "payment" && (
                <CheckoutPayment
                  setStep={setStep}
                  paymentMethod={paymentMethod}
                  setPaymentMethod={setPaymentMethod}
                />
              )}

              {step === "review" && address && (
                <CheckoutReview
                  address={address}
                  items={items}
                  handlePlaceOrder={handlePlaceOrder}
                  loading={loading}
                  total={totals.total}
                  paymentMethod={paymentMethod}
                  setStep={setStep}
                />
              )}
            </div>

            <CheckoutSummary
              items={items}
              subtotal={totals.subtotal}
              shipping={totals.shipping}
              tax={totals.tax}
              total={totals.total}
              currency={currency}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
