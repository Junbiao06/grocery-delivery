interface MyOrdersHeroProps {
  totalOrders: number;
}

const MyOrdersHero = ({ totalOrders }: MyOrdersHeroProps) => {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-end lg:p-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-app-orange">
          Order History
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-app-text sm:text-4xl">
          My Orders
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-app-text-light">
          Track active orders and review your completed grocery deliveries.
        </p>
      </div>

      <div className="rounded-2xl bg-app-cream px-4 py-3 text-sm text-app-text-light">
        <span className="font-semibold text-app-text">{totalOrders}</span> total
        orders
      </div>
    </div>
  );
};

export default MyOrdersHero;
