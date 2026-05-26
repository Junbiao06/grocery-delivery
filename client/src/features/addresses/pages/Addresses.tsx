import AppBreadcrumb from "@/components/ui/AppBreadcrumb";
import AppLoading from "@/components/ui/AppLoading";
import AddressCard from "@/features/addresses/components/AddressCard";
import AddressFormModal, {
  type AddressFormState,
} from "@/features/addresses/components/AddressFormModal";
import AddressesEmptyState from "@/features/addresses/components/AddressesEmptyState";
import AddressHero from "@/features/addresses/components/AddressHero";
import { scrollLock } from "@/lib/scrollLock";
import type { Address } from "@/types";
import { useEffect, useState } from "react";
import { dummyAddressData } from "../assets";

const emptyForm = {
  label: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  isDefault: false,
};

const Addresses = () => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AddressFormState>(emptyForm);

  const resetForm = () => {
    setForm({
      label: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      isDefault: false,
    });
    setShowForm(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      setAddresses((currentAddresses) =>
        currentAddresses.map((address) => {
          if (address._id !== editingId) {
            return form.isDefault ? { ...address, isDefault: false } : address;
          }

          return {
            ...address,
            ...form,
          };
        }),
      );
    } else {
      setAddresses((currentAddresses) => [
        ...currentAddresses.map((address) =>
          form.isDefault ? { ...address, isDefault: false } : address,
        ),
        {
          ...form,
          _id: `address-${Date.now()}`,
          lat: 0,
          lng: 0,
        },
      ]);
    }

    resetForm();
  };

  const onEditHandler = (address: Address) => {
    setForm({
      label: address.label,
      address: address.address,
      city: address.city,
      state: address.state,
      zip: address.zip,
      isDefault: address.isDefault,
    });
    setEditingId(address._id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setAddresses((currentAddresses) =>
      currentAddresses.filter((address) => address._id !== id),
    );
  };

  const handleSetDefault = (id: string) => {
    setAddresses((currentAddresses) =>
      currentAddresses.map((address) => ({
        ...address,
        isDefault: address._id === id,
      })),
    );
  };

  useEffect(() => {
    setLoading(true);

    const timerId = window.setTimeout(() => {
      setAddresses(dummyAddressData);
      setLoading(false);
    }, 400);

    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!showForm) return;

    return scrollLock();
  }, [showForm]);

  return (
    <div className="min-h-screen bg-app-cream px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AppBreadcrumb className="mb-6" items={[{ label: "Addresses" }]} />

        <AddressHero
          onAddAddress={() => {
            resetForm();
            setShowForm(true);
          }}
        />

        {loading ? (
          <div className="flex min-h-96 items-center justify-center">
            <AppLoading className="size-9 text-app-green" />
          </div>
        ) : addresses.length === 0 ? (
          <AddressesEmptyState />
        ) : (
          <div className="grid gap-4">
            {addresses.map((address) => (
              <AddressCard
                key={address._id}
                address={address}
                onEdit={onEditHandler}
                onDelete={handleDelete}
                onSetDefault={handleSetDefault}
              />
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <AddressFormModal
          form={form}
          editingId={editingId}
          onFormChange={setForm}
          onSubmit={handleSubmit}
          onClose={resetForm}
        />
      )}
    </div>
  );
};

export default Addresses;
