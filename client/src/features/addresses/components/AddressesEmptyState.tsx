import { MapPinIcon } from "lucide-react";

const AddressesEmptyState = () => {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-sm">
      <MapPinIcon className="size-14 text-app-text-light" />
      <h2 className="mt-4 text-2xl font-semibold">No addresses yet</h2>
      <p className="mt-2 text-sm text-app-text-light">
        Add your first address to speed up checkout.
      </p>
    </div>
  );
};

export default AddressesEmptyState;
