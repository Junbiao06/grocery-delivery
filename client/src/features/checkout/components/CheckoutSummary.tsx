import type { CartItem } from "@/types";

interface CheckoutSummaryProps {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
}

const CheckoutSummary = ({
  items,
  subtotal,
  shipping,
  tax,
  total,
  currency,
}: CheckoutSummaryProps) => {
  return (
    <aside className="h-fit rounded-3xl bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:p-6">
      <h2 className="text-xl font-semibold">Order Summary</h2>

      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div key={item.product._id} className="flex gap-3">
            <img
              src={item.product.image}
              alt={item.product.name}
              className="size-14 rounded-xl bg-app-cream object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-app-text">
                {item.product.name}
              </p>
              <p className="mt-1 text-xs text-app-text-light">
                {item.quantity} × {currency}
                {item.product.price.toFixed(2)}
              </p>
            </div>
            <p className="text-sm font-semibold">
              {currency}
              {(item.product.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-3 border-t border-app-border pt-5 text-sm">
        <div className="flex items-center justify-between text-app-text-light">
          <span>Subtotal</span>
          <span>
            {currency}
            {subtotal.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between text-app-text-light">
          <span>Delivery</span>
          <span>
            {shipping === 0 ? "Free" : `${currency}${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex items-center justify-between text-app-text-light">
          <span>Tax</span>
          <span>
            {currency}
            {tax.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-app-border pt-3 text-base font-semibold text-app-text">
          <span>Total</span>
          <span>
            {currency}
            {total.toFixed(2)}
          </span>
        </div>
      </div>
    </aside>
  );
};

export default CheckoutSummary;
