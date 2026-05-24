import { cn } from "@/lib/utils";
import type { Address } from "@/types";
import {
  CheckCircle2Icon,
  HomeIcon,
  MapPinIcon,
  PencilIcon,
  Trash2Icon,
} from "lucide-react";
import { formatAddress } from "./addressUtils";

interface AddressCardProps {
  address: Address;
  onEdit: (address: Address) => void;
  onDelete: (id: string) => void;
  onSetDefault: (id: string) => void;
}

const AddressCard = ({
  address,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) => {
  return (
    <article
      className={cn(
        "rounded-3xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md lg:p-6",
        address.isDefault && "bg-app-success/10 ring-2 ring-app-green/25",
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-app-cream">
            {address.label.toLowerCase() === "home" ? (
              <HomeIcon className="size-6 text-app-green" />
            ) : (
              <MapPinIcon className="size-6 text-app-orange" />
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-app-text">
                {address.label}
              </h2>
              {address.isDefault && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  <CheckCircle2Icon className="size-3.5" />
                  Default
                </span>
              )}
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-app-text-light">
              {formatAddress(address)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {!address.isDefault && (
            <button
              className="rounded-full border border-app-border bg-white px-4 py-2 text-sm font-semibold text-app-text-light hover:bg-app-cream hover:text-app-text"
              onClick={() => onSetDefault(address._id)}
            >
              Set Default
            </button>
          )}
          <button
            className="inline-flex items-center gap-2 rounded-full border border-app-border bg-white px-4 py-2 text-sm font-semibold text-app-text-light hover:bg-app-cream hover:text-app-text"
            onClick={() => onEdit(address)}
          >
            <PencilIcon className="size-4" />
            Edit
          </button>
          <button
            className="inline-flex items-center gap-2 rounded-full border border-app-border bg-white px-4 py-2 text-sm font-semibold text-app-text-light hover:bg-app-cream hover:text-app-text"
            onClick={() => onDelete(address._id)}
          >
            <Trash2Icon className="size-4" />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default AddressCard;
