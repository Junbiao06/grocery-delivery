import { XIcon } from "lucide-react";

export interface AddressFormState {
  label: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

interface AddressFormModalProps {
  form: AddressFormState;
  editingId: string | null;
  onFormChange: (form: AddressFormState) => void;
  onSubmit: (event: React.FormEvent) => void;
  onClose: () => void;
}

const AddressFormModal = ({
  form,
  editingId,
  onFormChange,
  onSubmit,
  onClose,
}: AddressFormModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-5 shadow-2xl sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">
              {editingId ? "Edit Address" : "Add Address"}
            </h2>
            <p className="mt-1 text-sm text-app-text-light">
              Fill in your delivery address details.
            </p>
          </div>
          <button
            className="rounded-full p-2 text-app-text-light hover:bg-app-cream hover:text-app-text"
            onClick={onClose}
          >
            <XIcon className="size-5" />
          </button>
        </div>

        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="text-sm font-semibold text-app-text">Label</label>
            <input
              className="mt-2 w-full rounded-2xl border border-app-border bg-white px-4 py-3 text-sm outline-none focus:border-app-green"
              value={form.label}
              onChange={(event) =>
                onFormChange({ ...form, label: event.target.value })
              }
              placeholder="Home, Work, Apartment..."
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-app-text">
              Address
            </label>
            <textarea
              className="mt-2 min-h-24 w-full rounded-2xl border border-app-border bg-white px-4 py-3 text-sm outline-none focus:border-app-green"
              value={form.address}
              onChange={(event) =>
                onFormChange({ ...form, address: event.target.value })
              }
              placeholder="Street, building, apartment"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="text-sm font-semibold text-app-text">
                City
              </label>
              <input
                className="mt-2 w-full rounded-2xl border border-app-border bg-white px-4 py-3 text-sm outline-none focus:border-app-green"
                value={form.city}
                onChange={(event) =>
                  onFormChange({ ...form, city: event.target.value })
                }
                required
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-app-text">
                State
              </label>
              <input
                className="mt-2 w-full rounded-2xl border border-app-border bg-white px-4 py-3 text-sm outline-none focus:border-app-green"
                value={form.state}
                onChange={(event) =>
                  onFormChange({ ...form, state: event.target.value })
                }
                required
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-app-text">ZIP</label>
              <input
                className="mt-2 w-full rounded-2xl border border-app-border bg-white px-4 py-3 text-sm outline-none focus:border-app-green"
                value={form.zip}
                onChange={(event) =>
                  onFormChange({ ...form, zip: event.target.value })
                }
                required
              />
            </div>
          </div>

          <label className="flex items-center gap-3 rounded-2xl bg-app-cream p-4 text-sm font-semibold text-app-text">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(event) =>
                onFormChange({ ...form, isDefault: event.target.checked })
              }
              className="size-4 accent-app-green"
            />
            Set as default delivery address
          </label>

          <div className="flex gap-3">
            <button
              type="button"
              className="flex-1 rounded-full border border-app-border px-5 py-3 text-sm font-semibold hover:bg-app-cream"
              onClick={onClose}
            >
              Cancel
            </button>
            <button className="flex-1 rounded-full bg-app-green px-5 py-3 text-sm font-semibold text-white hover:bg-app-green-light">
              {editingId ? "Save Changes" : "Save Address"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddressFormModal;
