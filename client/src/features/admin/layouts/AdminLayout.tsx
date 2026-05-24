import AppNavbar from "@/layouts/components/AppNavbar";
import {
  BarChart3Icon,
  LogOutIcon,
  PackageSearchIcon,
  PlusIcon,
  ShieldIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: BarChart3Icon, end: true },
  { to: "/admin/products/new", label: "Add Product", icon: PlusIcon },
  { to: "/admin/products", label: "Products", icon: PackageSearchIcon },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBagIcon },
  { to: "/admin/delivery-partners", label: "Delivery Partners", icon: TruckIcon },
  { to: "/", label: "Exit", icon: LogOutIcon },
];

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-app-cream">
      <div className="max-lg:hidden">
        <AppNavbar />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
        <aside className="h-fit w-full shrink-0 rounded-2xl border border-app-border bg-white p-4 lg:w-64">
          <div className="mb-4 border-b border-app-border pb-4">
            <h2 className="flex items-center gap-2 px-2 text-lg font-semibold text-app-green">
              <ShieldIcon className="size-5" />
              Admin Panel
            </h2>
          </div>

          <nav className="flex flex-col gap-1.5">
            {adminLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md p-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-app-green text-white"
                      : "text-app-text-light hover:bg-orange-50 hover:text-app-text"
                  }`
                }
              >
                <link.icon className="size-4" />
                {link.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 pb-20">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
