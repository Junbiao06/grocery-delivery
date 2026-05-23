import {
  CreditCardIcon,
  MapPinIcon,
  PhoneIcon,
  ReceiptTextIcon,
  UserIcon,
} from "lucide-react";
import LiveMap from "./LiveMap";
import OrderOTP from "./OrderOTP";
import {
  formatOrderAddress,
  formatOrderDate,
  type DashboardOrder,
} from "./orderTrackingUtils";

interface OrderTrackingSidebarProps {
  order: DashboardOrder;
  currency: string;
}

const OrderTrackingSidebar = ({ order, currency }: OrderTrackingSidebarProps) => {
  return (
    <aside className="space-y-6">
      <OrderOTP order={order} />

      <section className="rounded-3xl bg-white p-5 shadow-sm lg:p-6">
        <h2 className="mb-4 text-xl font-semibold">Live Location</h2>
        <LiveMap order={order} liveLocation={order.liveLocation} />
        <div className="mt-4 space-y-2 text-sm text-app-text-light">
          <p>
            Lat:{" "}
            <span className="font-semibold text-app-text">
              {order.liveLocation.lat}
            </span>
          </p>
          <p>
            Lng:{" "}
            <span className="font-semibold text-app-text">
              {order.liveLocation.lng}
            </span>
          </p>
          <p>Updated {formatOrderDate(order.liveLocation.updatedAt)}</p>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm lg:p-6">
        <h2 className="mb-4 text-xl font-semibold">Delivery Address</h2>
        <div className="flex gap-3 text-sm">
          <MapPinIcon className="mt-0.5 size-5 shrink-0 text-app-orange" />
          <div>
            <p className="font-semibold text-app-text">
              {order.shippingAddress.label}
            </p>
            <p className="mt-1 leading-6 text-app-text-light">
              {formatOrderAddress(order)}
            </p>
          </div>
        </div>
      </section>

      {order.deliveryPartner && (
        <section className="rounded-3xl bg-white p-5 shadow-sm lg:p-6">
          <h2 className="mb-4 text-xl font-semibold">Delivery Partner</h2>
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-app-cream">
              <UserIcon className="size-6 text-app-green" />
            </div>
            <div>
              <p className="font-semibold text-app-text">
                {order.deliveryPartner.name}
              </p>
              <p className="text-sm text-app-text-light">
                {order.deliveryPartner.email}
              </p>
            </div>
          </div>
          <a
            href={`tel:${order.deliveryPartner.phone}`}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-app-text px-4 py-2.5 text-sm font-semibold text-white hover:bg-app-green"
          >
            <PhoneIcon className="size-4" />
            Call Partner
          </a>
        </section>
      )}

      <section className="rounded-3xl bg-white p-5 shadow-sm lg:p-6">
        <h2 className="mb-4 text-xl font-semibold">Payment Summary</h2>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between text-app-text-light">
            <span>Subtotal</span>
            <span>
              {currency}
              {order.subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-app-text-light">
            <span>Delivery Fee</span>
            <span>
              {currency}
              {order.deliveryFee.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-app-text-light">
            <span>Tax</span>
            <span>
              {currency}
              {order.tax.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-app-border pt-3 text-base font-semibold text-app-text">
            <span>Total</span>
            <span>
              {currency}
              {order.total.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="mt-4 grid gap-2 text-sm text-app-text-light">
          <p className="inline-flex items-center gap-2">
            <CreditCardIcon className="size-4" />
            {order.paymentMethod.toUpperCase()} ·{" "}
            {order.isPaid ? "Paid" : "Pay on delivery"}
          </p>
          <p className="inline-flex items-center gap-2">
            <ReceiptTextIcon className="size-4" />
            Invoice available after delivery
          </p>
        </div>
      </section>
    </aside>
  );
};

export default OrderTrackingSidebar;
