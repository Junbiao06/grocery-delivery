import { PackageCheckIcon } from "lucide-react";

const OrdersEmptyState = () => {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-sm">
      <PackageCheckIcon className="size-14 text-app-text-light" />
      <h2 className="mt-4 text-2xl font-semibold">No orders found</h2>
      <p className="mt-2 text-sm text-app-text-light">
        There are no orders in this status yet.
      </p>
    </div>
  );
};

export default OrdersEmptyState;
