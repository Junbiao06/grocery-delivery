import { PlusIcon } from "lucide-react";

interface AddressHeroProps {
  onAddAddress: () => void;
}

const AddressHero = ({ onAddAddress }: AddressHeroProps) => {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-end lg:p-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-app-orange">
          Saved Locations
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-app-text sm:text-4xl">
          My Addresses
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-app-text-light">
          Manage your delivery addresses for faster checkout.
        </p>
      </div>

      <button
        className="inline-flex items-center justify-center gap-2 rounded-full bg-app-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-app-green-light"
        onClick={onAddAddress}
      >
        <PlusIcon className="size-4" />
        Add Address
      </button>
    </div>
  );
};

export default AddressHero;
