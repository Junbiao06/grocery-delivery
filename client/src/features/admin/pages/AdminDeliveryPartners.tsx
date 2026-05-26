import AppLoading from "@/components/ui/AppLoading";
import { dummyDeliveryPartnerData } from "@/features/admin/assets";
import type { DeliveryPartner } from "@/types";
import { MailIcon, PhoneIcon, PlusIcon, TruckIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const AdminDeliveryPartners = () => {
  const [partners, setPartners] = useState<DeliveryPartner[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    vehicleType: "bike" as DeliveryPartner["vehicleType"],
  });

  useEffect(() => {
    setPartners(dummyDeliveryPartnerData);

    const timerId = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timerId);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);

    window.setTimeout(() => {
      setPartners((currentPartners) => [
        {
          _id: crypto.randomUUID(),
          name: form.name,
          email: form.email,
          phone: form.phone,
          avatar: "",
          vehicleType: form.vehicleType,
          isActive: true,
          createdAt: new Date().toISOString(),
        },
        ...currentPartners,
      ]);
      setSaving(false);
      setShowForm(false);
      setForm({
        name: "",
        email: "",
        password: "",
        phone: "",
        vehicleType: "bike",
      });
      toast.success("Delivery partner created");
    }, 500);
  };

  const toggleActive = (id: string) => {
    setPartners((currentPartners) =>
      currentPartners.map((partner) =>
        partner._id === id
          ? { ...partner, isActive: !partner.isActive }
          : partner,
      ),
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center text-app-text-light">
        <AppLoading className="size-8" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-app-text">
          Delivery Partners
        </h1>
        <button
          className="flex items-center gap-2 rounded-xl bg-app-green px-4 py-2 text-sm font-semibold text-white hover:bg-app-green-light"
          onClick={() => setShowForm(true)}
        >
          <PlusIcon className="size-4" />
          Add Partner
        </button>
      </div>

      {partners.length === 0 ? (
        <div className="rounded-2xl border border-app-border bg-white py-16 text-center">
          <TruckIcon className="mx-auto mb-3 size-12 text-app-border" />
          <p className="mb-1 text-lg font-semibold text-app-text">
            No delivery partners
          </p>
          <p className="text-sm text-app-text-light">
            Onboard your first partner to get started
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {partners.map((partner) => (
            <div
              key={partner._id}
              className="space-y-3 rounded-2xl border border-app-border bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-app-green">
                    <span className="text-sm font-semibold text-white">
                      {partner.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-app-text">
                      {partner.name}
                    </p>
                    <p className="text-xs capitalize text-app-text-light">
                      {partner.vehicleType}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    partner.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {partner.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="space-y-1.5 text-sm text-app-text-light">
                <p className="flex items-center gap-2">
                  <MailIcon className="size-3.5 text-zinc-400" />
                  {partner.email}
                </p>
                <p className="flex items-center gap-2">
                  <PhoneIcon className="size-3.5 text-zinc-400" />
                  {partner.phone}
                </p>
              </div>

              <button
                className={`w-full rounded-lg py-2 text-xs font-medium ${
                  partner.isActive
                    ? "bg-red-50 text-red-600 hover:bg-red-100"
                    : "bg-green-50 text-green-600 hover:bg-green-100"
                }`}
                onClick={() => toggleActive(partner._id)}
              >
                {partner.isActive ? "Deactivate" : "Activate"}
              </button>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <>
          <div
            className="fixed inset-0 z-50 bg-app-cream/80 backdrop-blur"
            onClick={() => setShowForm(false)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <form
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
              onSubmit={handleSubmit}
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-app-green">
                  Onboard Delivery Partner
                </h2>
                <button
                  type="button"
                  className="rounded-lg p-2 hover:bg-app-cream"
                  onClick={() => setShowForm(false)}
                >
                  <XIcon className="size-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-app-green">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    className="w-full rounded-xl border border-app-border px-4 py-2.5 text-sm outline-none focus:border-app-green"
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-app-green">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      className="w-full rounded-xl border border-app-border px-4 py-2.5 text-sm outline-none focus:border-app-green"
                      onChange={(event) =>
                        setForm({ ...form, email: event.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-app-green">
                      Password
                    </label>
                    <input
                      required
                      minLength={6}
                      type="password"
                      value={form.password}
                      className="w-full rounded-xl border border-app-border px-4 py-2.5 text-sm outline-none focus:border-app-green"
                      onChange={(event) =>
                        setForm({ ...form, password: event.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-app-green">
                      Phone
                    </label>
                    <input
                      required
                      type="text"
                      value={form.phone}
                      className="w-full rounded-xl border border-app-border px-4 py-2.5 text-sm outline-none focus:border-app-green"
                      onChange={(event) =>
                        setForm({ ...form, phone: event.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-app-green">
                      Vehicle Type
                    </label>
                    <select
                      value={form.vehicleType}
                      className="w-full rounded-xl border border-app-border bg-white px-4 py-2.5 text-sm outline-none focus:border-app-green"
                      onChange={(event) =>
                        setForm({
                          ...form,
                          vehicleType: event.target
                            .value as DeliveryPartner["vehicleType"],
                        })
                      }
                    >
                      <option value="bike">Bike</option>
                      <option value="scooter">Scooter</option>
                      <option value="car">Car</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="mt-6 w-full rounded-xl bg-app-green py-3 font-semibold text-white hover:bg-app-green-light disabled:opacity-60"
              >
                {saving ? "Creating..." : "Create Partner"}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDeliveryPartners;
