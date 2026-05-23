import type { DashboardOrder } from "./orderTrackingUtils";

interface OrderItemsCardProps {
  order: DashboardOrder;
  itemCount: number;
  currency: string;
}

const OrderItemsCard = ({ order, itemCount, currency }: OrderItemsCardProps) => {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm lg:p-8">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Order Items</h2>
        <span className="rounded-full bg-app-cream px-3 py-1 text-sm font-semibold text-app-text-light">
          {itemCount} items
        </span>
      </div>

      <div className="space-y-3">
        {order.items.map((item) => (
          <div
            key={item._id}
            className="flex gap-4 rounded-2xl border border-app-border p-3"
          >
            <img
              src={item.image}
              alt={item.name}
              className="size-20 shrink-0 rounded-xl bg-app-cream object-cover"
            />
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold text-app-text">
                {item.name}
              </h3>
              <p className="mt-1 text-sm text-app-text-light">
                {currency}
                {item.price.toFixed(2)} / {item.unit}
              </p>
              <p className="mt-2 text-sm font-semibold text-app-text">
                Qty: {item.quantity}
              </p>
            </div>
            <div className="text-right font-semibold text-app-text">
              {currency}
              {(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OrderItemsCard;
