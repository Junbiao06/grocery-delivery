import heroImage from "@/assets/hero.jpeg";
import { BikeIcon } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DeliveryLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    window.setTimeout(() => {
      setLoading(false);
      navigate("/delivery");
    }, 500);
  };

  return (
    <div className="flex min-h-screen">
      <div className="relative hidden items-center justify-center bg-app-green lg:flex lg:w-1/2">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-10"
        />
        <div className="relative px-12 text-center">
          <h2 className="mb-4 text-4xl font-semibold text-white">
            Delivery Partner Portal
          </h2>
          <p className="mx-auto max-w-sm font-serif text-xl text-white/60">
            Manage your deliveries and keep customers happy.
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-app-cream px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <BikeIcon className="size-7 text-app-green" />
              <span className="text-2xl font-semibold text-app-green">
                Instacart
              </span>
            </div>
            <h1 className="mb-2 text-2xl font-semibold text-app-green">
              Delivery Partner Login
            </h1>
            <p className="text-sm text-app-text-light">
              Sign in to manage your deliveries
            </p>
          </div>

          <form
            className="space-y-5 rounded-2xl bg-white p-8 shadow-sm"
            onSubmit={handleSubmit}
          >
            <div>
              <label className="mb-1.5 block text-sm font-medium text-app-green">
                Email
              </label>
              <input
                required
                type="email"
                value={email}
                placeholder="partner@example.com"
                className="w-full rounded-xl border border-app-border px-4 py-2.5 text-sm"
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-app-green">
                Password
              </label>
              <input
                required
                type="password"
                value={password}
                placeholder="••••••••"
                className="w-full rounded-xl border border-app-border px-4 py-2.5 text-sm"
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-app-green py-3 font-semibold text-white hover:bg-app-green-light disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DeliveryLogin;
