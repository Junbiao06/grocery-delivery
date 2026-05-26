import { ChevronLeftIcon, ChevronRightIcon, CreditCardIcon } from "lucide-react";
import type { CheckoutStep, PaymentMethod } from "./checkoutUtils";

interface CheckoutPaymentProps {
  setStep: (step: CheckoutStep) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (paymentMethod: PaymentMethod) => void;
}

const paymentMethods: {
  value: PaymentMethod;
  label: string;
  desc: string;
}[] = [
  {
    value: "card",
    label: "Credit / Debit Card",
    desc: "Pay securely with your card",
  },
  {
    value: "cash",
    label: "Cash on Delivery",
    desc: "Pay when you receive",
  },
];

const CheckoutPayment = ({
  setStep,
  paymentMethod,
  setPaymentMethod,
}: CheckoutPaymentProps) => {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm lg:p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-app-green">
        <CreditCardIcon className="size-5" />
        Payment Method
      </h2>

      <button
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-app-text-light hover:text-app-green"
        onClick={() => {
          setStep("address");
        }}
      >
        <ChevronLeftIcon className="size-4" />
        Back
      </button>

      <div className="space-y-3">
        {paymentMethods.map((method) => (
          <label
            key={method.value}
            className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-all ${
              paymentMethod === method.value
                ? "border-app-green bg-app-cream"
                : "border-app-border hover:border-app-green-lighter"
            }`}
          >
            <input
              type="radio"
              name="payment"
              value={method.value}
              checked={paymentMethod === method.value}
              onChange={(event) =>
                setPaymentMethod(event.target.value as PaymentMethod)
              }
              className="size-4 accent-app-green"
            />
            <div>
              <p className="text-sm font-semibold text-app-green">
                {method.label}
              </p>
              <p className="text-xs text-app-text-light">{method.desc}</p>
            </div>
          </label>
        ))}
      </div>

      <button
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-app-green px-5 py-3 text-sm font-semibold text-white hover:bg-app-green-light"
        onClick={() => {
          setStep("review");
          scrollTo(0, 0);
        }}
      >
        Review Order
        <ChevronRightIcon className="size-4" />
      </button>
    </div>
  );
};

export default CheckoutPayment;
