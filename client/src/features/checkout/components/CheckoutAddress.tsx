import type { Address } from "@/types";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  MapPinIcon,
  PencilIcon,
  PlusIcon,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { formatCheckoutAddress, type CheckoutStep } from "./checkoutUtils";

interface CheckoutAddressProps {
  addresses: Address[];
  address: Address | null;
  setAddress: (address: Address) => void;
  setStep: (step: CheckoutStep) => void;
}

const CheckoutAddress = ({
  addresses,
  address,
  setAddress,
  setStep,
}: CheckoutAddressProps) => {
  const [showAddressList, setShowAddressList] = useState(false);
  const availableAddresses = addresses.filter(
    (item) => item._id !== address?._id,
  );

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm lg:p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-app-green">
        <MapPinIcon className="size-5" />
        Delivery Address
      </h2>

      {address && (
        <div className="mb-5 rounded-2xl border border-app-green/20 bg-app-success/10 p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <MapPinIcon className="size-4 text-app-green" />
                <span className="text-sm font-semibold text-app-text">
                  {address.label}
                </span>
                {address.isDefault && (
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-app-green">
                    Default
                  </span>
                )}
              </div>
              <p className="text-sm leading-6 text-app-text-light">
                {formatCheckoutAddress(address)}
              </p>
            </div>

            <div className="flex gap-2">
              <Link
                to="/addresses"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-app-text-light hover:bg-app-cream hover:text-app-text"
              >
                <PencilIcon className="size-4" />
                Modify
              </Link>
              <button
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-app-text-light hover:bg-app-cream hover:text-app-text"
                onClick={() => setShowAddressList((value) => !value)}
              >
                Change
                <ChevronDownIcon
                  className={`size-4 transition ${
                    showAddressList ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddressList && availableAddresses.length > 0 && (
        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          {availableAddresses.map((item) => (
            <button
              key={item._id}
              className="rounded-2xl border border-app-border p-4 text-left transition-colors hover:bg-app-cream"
              onClick={() => {
                setAddress(item);
                setShowAddressList(false);
              }}
            >
              <div className="mb-1 flex items-center gap-2">
                <MapPinIcon className="size-4 text-app-green" />
                <span className="text-sm font-semibold text-app-text">
                  {item.label}
                </span>
                {item.isDefault && (
                  <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-app-orange">
                    Default
                  </span>
                )}
              </div>
              <p className="truncate text-sm text-app-text-light">
                {item.address}
              </p>
              <p className="text-xs text-app-text-light">
                {item.city}, {item.state} {item.zip}
              </p>
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/addresses"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-app-border px-5 py-3 text-sm font-semibold text-app-text-light hover:bg-app-cream hover:text-app-text"
        >
          Add New Address
          <PlusIcon className="size-4" />
        </Link>
        <button
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-app-green px-5 py-3 text-sm font-semibold text-white hover:bg-app-green-light disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!address}
          onClick={() => {
            setStep("payment");
            scrollTo(0, 0);
          }}
        >
          Continue to Payment
          <ChevronRightIcon className="size-4" />
        </button>
      </div>
    </div>
  );
};

export default CheckoutAddress;
