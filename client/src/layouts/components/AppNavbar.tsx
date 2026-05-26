import {
  ArrowUpRight,
  BikeIcon,
  ChevronDownIcon,
  LogOut,
  MapPin,
  MenuIcon,
  Package,
  SearchIcon,
  Shield,
  ShoppingCartIcon,
  User,
  XIcon,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { useCartStore } from "@/stores/cartStore";
import { useShallow } from "zustand/react/shallow";

const AppNavbar = () => {
  const user: any = {
    name: "Junbiao",
    email: "junbiao@example.com",
    isAdmin: true,
  };
  // const user: any = null;
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navLinksRef = useRef<HTMLDivElement>(null);
  const activeLinkRef = useRef<HTMLAnchorElement>(null);
  const [underlineStyle, setUnderlineStyle] = useState({
    width: 0,
    x: 0,
  });
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { cartCount, setIsCartOpen } = useCartStore(
    useShallow((state) => ({
      cartCount: state.cartCount,
      setIsCartOpen: state.setIsCartOpen,
    })),
  );

  const navLinks = [
    { to: "/", label: "Home", end: true },
    { to: "/products", label: "Products" },
    { to: "/deals", label: "Deals" },
  ];

  const dropdownLinks = [
    {
      to: "/orders",
      label: "My Orders",
      showOnMobileOnly: false,
      icon: <Package className="size-4" />,
    },
    {
      to: "/addresses",
      label: "Addresses",
      showOnMobileOnly: false,
      icon: <MapPin className="size-4" />,
    },
    {
      to: "/products",
      label: "Products",
      showOnMobileOnly: true,
      icon: <ArrowUpRight className="size-4" />,
    },
    {
      to: "/deals",
      label: "Deals",
      showOnMobileOnly: true,
      icon: <ArrowUpRight className="size-4" />,
    },
  ];

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    setUserMenuOpen(false);
  };

  useEffect(() => {
    const updateUnderline = () => {
      if (!navLinksRef.current || !activeLinkRef.current) return;

      const navRect = navLinksRef.current.getBoundingClientRect();
      const activeRect = activeLinkRef.current.getBoundingClientRect();

      setUnderlineStyle({
        width: activeLinkRef.current.offsetWidth,
        x: activeRect.left - navRect.left,
      });
    };

    updateUnderline();
    window.addEventListener("resize", updateUnderline);

    return () => window.removeEventListener("resize", updateUnderline);
  }, [pathname]);

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-app-border w-full max-w-full overflow-x-clip">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between h-16 gap-x-4">
        {/* Logo */}
        <Link to={"/"} className="flex items-center gap-x-2 min-w-0">
          <BikeIcon className="size-6 shrink-0" />
          <span className="text-2xl font-semibold truncate">Instacart</span>
        </Link>

        {/* Nav Links */}
        <div
          ref={navLinksRef}
          className="relative hidden md:flex items-center gap-6 text-md text-app-text-light"
        >
          {navLinks.map((link) => {
            const isActive = link.end
              ? pathname === link.to
              : pathname.startsWith(link.to);

            return (
              <Link
                key={link.to}
                to={link.to}
                ref={isActive ? activeLinkRef : null}
                className={cn(
                  "px-1 transition-colors duration-100 hover:text-app-orange hover:font-semibold",
                  isActive && "text-app-orange font-semibold",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <span
            className="absolute -bottom-2 left-0 h-0.5 rounded-full bg-app-orange transition-all duration-300"
            style={{
              width: `${underlineStyle.width}px`,
              transform: `translateX(${underlineStyle.x}px)`,
            }}
          />
        </div>

        {/* Search */}
        <form
          className="hidden sm:flex flex-1 max-w-sm text-sm sm:text-md"
          onSubmit={handleSearch}
        >
          <div className="w-full relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search for groceries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-12 py-2 bg-app-orange/15 rounded-full not-focus:border-app-border focus:outline-none focus:ring-2 focus:ring-app-orange/30"
            />
          </div>
        </form>

        {/* Action */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Cart */}
          <button className="relative p-2" onClick={() => setIsCartOpen(true)}>
            <ShoppingCartIcon className="size-6 text-app-text hover:text-app-orange" />
            {cartCount > 0 && (
              <div className="absolute -top-1 -right-1 bg-app-orange rounded-full w-4 h-4 shrink-0 text-white text-xs">
                {cartCount > 99 ? "99" : cartCount}
              </div>
            )}
          </button>

          {/* User */}
          <div className="relative">
            {user ? (
              <div
                className="flex items-center gap-x-2 cursor-pointer"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <button className="rounded-full bg-app-green w-8 h-8 text-white">
                  {user.name.charAt(0).toUpperCase()}
                </button>
                <ChevronDownIcon
                  className={cn(
                    "size-4 transition-transform duration-300",
                    userMenuOpen && "rotate-180",
                  )}
                />
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden md:flex rounded-full bg-app-green text-white px-5 py-2 items-center gap-x-2 text-md hover:bg-app-green-light transition-colors"
                >
                  <User className="size-4" />
                  <span>Sign In</span>
                </Link>
                {userMenuOpen ? (
                  <XIcon
                    className="size-6 md:hidden"
                    onClick={() => setUserMenuOpen(false)}
                  />
                ) : (
                  <MenuIcon
                    className="size-6 md:hidden"
                    onClick={() => setUserMenuOpen(true)}
                  />
                )}
              </>
            )}

            {/* User Dropdown */}
            {userMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setUserMenuOpen(false)}
                />
                <div className="absolute right-0 mt-3 w-42 md:w-56 bg-white rounded-xl shadow-lg border border-app-border py-2 z-50 animate-fade-in">
                  {user && (
                    <>
                      <div className="px-4 py-2 border-b border-app-border flex flex-col">
                        <span className="font-semibold">{user?.name}</span>
                        <span className="text-app-text-light text-xs md:text-sm">
                          {user?.email}
                        </span>
                      </div>
                    </>
                  )}

                  <div
                    className={cn(
                      user
                        ? "border-b border-app-border"
                        : "md:border-b md:border-app-border",
                    )}
                  >
                    {!user && (
                      <Link
                        to="/login"
                        className={cn(
                          "flex md:hidden items-center gap-x-3 px-4 py-3 text-sm hover:bg-app-orange/10 text-app-text-light hover:text-app-text",
                        )}
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User className="size-4" />
                        <span>Sign in</span>
                      </Link>
                    )}
                    {dropdownLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className={cn(
                          "hidden sm:flex items-center gap-x-3 px-4 py-3 text-sm hover:bg-app-orange/10 text-app-text-light hover:text-app-text",
                          link.showOnMobileOnly && "flex md:hidden",
                        )}
                        onClick={() => setUserMenuOpen(false)}
                      >
                        {link.icon}
                        <span>{link.label}</span>
                      </Link>
                    ))}
                    {user?.isAdmin && (
                      <Link
                        to={"/"}
                        className="flex items-center gap-x-4 px-4 py-3 text-sm hover:bg-app-orange/10 text-app-orange"
                      >
                        <Shield className="size-4" />
                        <span>Admin Panel</span>
                      </Link>
                    )}
                  </div>
                  {user && (
                    <button
                      className="flex items-center gap-x-4 px-4 py-3 text-sm hover:bg-app-error/30 text-app-error w-full"
                      onClick={() => handleLogout()}
                    >
                      <LogOut className="size-4" />
                      <span>Logout</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;
