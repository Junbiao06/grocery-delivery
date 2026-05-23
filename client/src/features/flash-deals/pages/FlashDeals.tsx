import AppLoading from "@/components/ui/AppLoading";
import { dummyProducts } from "@/features/home/assets";
import ProductCard from "@/features/products/components/ProductCard";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  FlameIcon,
  HomeIcon,
  PackageSearchIcon,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const FlashDeals = () => {
  const [sort, setSort] = useState("discount-desc");
  const [loading, setLoading] = useState(false);

  const dealProducts = useMemo(() => {
    const products = dummyProducts.filter((product) => product.discount > 0);

    if (sort === "discount-desc") {
      return [...products].sort((a, b) => b.discount - a.discount);
    }

    if (sort === "price-asc") {
      return [...products].sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      return [...products].sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      return [...products].sort((a, b) => b.rating - a.rating);
    }

    return products;
  }, [sort]);

  const topDeal = dealProducts[0];
  const highestDiscount = topDeal?.discount ?? 0;
  const dealCount = dealProducts.length;

  useEffect(() => {
    setLoading(true);

    const timerId = window.setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => window.clearTimeout(timerId);
  }, [sort]);

  return (
    <div className="min-h-screen bg-app-cream pb-32">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 text-sm" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-app-text-light">
            <li>
              <Link to="/" className="hover:text-app-green" aria-label="Home">
                <HomeIcon className="size-4" />
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4" />
            </li>
            <li className="font-medium text-app-text" aria-current="page">
              Flash Deals
            </li>
          </ol>
        </nav>

        <section className="relative min-h-72 overflow-hidden rounded-3xl bg-app-orange text-white shadow-sm my-12">
          <div className="absolute inset-0 bg-app-orange/70" />

          <div className="relative flex min-h-72 flex-col justify-center px-6 py-10 sm:px-8 lg:px-10">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">
              <FlameIcon className="size-4" />
              Limited-time grocery savings
            </div>
            <h1 className="text-4xl font-semibold sm:text-5xl flex items-center gap-4">
              <Zap className="size-12 fill-yellow-300 text-yellow-300" />
              Flash Deals
              <Zap className="size-12 fill-yellow-300 text-yellow-300" />
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/85 text-center md:text-start">
              Save on fresh picks and daily essentials before these discounts
              disappear.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold justify-center md:justify-start">
              <span className="rounded-full bg-white/20 px-4 py-2">
                {dealCount} active deals
              </span>
              <span className="rounded-full bg-white/20 px-4 py-2">
                Up to {highestDiscount}% off
              </span>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-app-text">
              Today's discounted products
            </h2>
            <p className="mt-1 text-sm text-app-text-light">
              {loading
                ? "Loading discounted products..."
                : `${dealCount} discounted products available.`}
            </p>
          </div>

          <div className="relative flex items-center gap-3">
            <label
              htmlFor="deal-sort"
              className="whitespace-nowrap text-sm font-semibold text-app-text"
            >
              Sort by:
            </label>
            <select
              id="deal-sort"
              value={sort}
              className="block w-52 appearance-none rounded-2xl border border-app-border bg-white px-4 py-2 pr-10 text-sm font-medium text-app-text shadow-sm focus:border-app-green focus:ring-app-green"
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="discount-desc">Biggest Discount</option>
              <option value="rating">Rating</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-app-text-light" />
          </div>
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="flex min-h-80 items-center justify-center text-app-text-light">
              <AppLoading className="size-8" />
            </div>
          ) : dealProducts.length === 0 ? (
            <div className="flex min-h-100 flex-col items-center justify-center gap-4 rounded-3xl bg-white p-10 text-center">
              <PackageSearchIcon className="size-10" />
              <div>
                <h2 className="text-xl font-semibold">No flash deals found</h2>
                <p className="mt-1 text-sm text-app-text-light">
                  Check back later for fresh discounts.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {dealProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlashDeals;
