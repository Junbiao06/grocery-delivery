import AppBreadcrumb from "@/components/ui/AppBreadcrumb";
import AppLoading from "@/components/ui/AppLoading";
import { categoriesData, dummyProducts } from "@/features/home/assets";
import ProductCard from "@/features/products/components/ProductCard";
import type { Product } from "@/types";
import {
  ChevronDownIcon,
  PackageSearchIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  const query = searchParams.get("q")?.trim() || "";
  const sort = searchParams.get("sort") || "";

  const categoryNameMap = useMemo(() => {
    return new Map(
      categoriesData.map((category) => [category.slug, category.name]),
    );
  }, []);

  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  useEffect(() => {
    setLoading(true);

    let filteredProducts = query
      ? dummyProducts.filter((product) => {
          const keyword = query.toLowerCase();
          const categoryName =
            categoryNameMap.get(product.category)?.toLowerCase() || "";

          return (
            product.name.toLowerCase().includes(keyword) ||
            product.description.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword) ||
            categoryName.includes(keyword)
          );
        })
      : [...dummyProducts];

    if (sort === "name") {
      filteredProducts = [...filteredProducts].sort((a, b) =>
        a.name.localeCompare(b.name),
      );
    }

    if (sort === "rating") {
      filteredProducts = [...filteredProducts].sort(
        (a, b) => b.rating - a.rating,
      );
    }

    if (sort === "price-asc") {
      filteredProducts = [...filteredProducts].sort(
        (a, b) => a.price - b.price,
      );
    }

    if (sort === "price-desc") {
      filteredProducts = [...filteredProducts].sort(
        (a, b) => b.price - a.price,
      );
    }

    setProducts(filteredProducts);

    const timerId = window.setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => window.clearTimeout(timerId);
  }, [categoryNameMap, query, sort]);

  const updateSearchParams = (key: string, value: string) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());

    if (value) {
      newSearchParams.set(key, value);
    } else {
      newSearchParams.delete(key);
    }

    setSearchParams(newSearchParams);
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newSearchParams = new URLSearchParams(searchParams.toString());
    const nextQuery = searchInput.trim();

    if (nextQuery) {
      newSearchParams.set("q", nextQuery);
    } else {
      newSearchParams.delete("q");
    }

    setSearchParams(newSearchParams);
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="min-h-screen bg-app-cream pb-32">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AppBreadcrumb className="mb-4" items={[{ label: "Search Results" }]} />

        <section className="overflow-hidden rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-app-orange/10 px-3 py-1 text-sm font-semibold text-app-orange">
                <SearchIcon className="size-4" />
                Product search
              </span>
              <h1 className="mt-4 text-3xl font-semibold text-app-text sm:text-4xl">
                Search Results
              </h1>
              <p className="mt-2 text-sm leading-6 text-app-text-light">
                {query
                  ? `Showing grocery products matching “${query}”.`
                  : "Browse all products or search for fresh groceries, pantry staples, snacks, and more."}
              </p>
            </div>

            <form
              className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-xl"
              onSubmit={handleSearch}
            >
              <div className="relative flex-1">
                <SearchIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-app-text-light" />
                <input
                  type="search"
                  value={searchInput}
                  placeholder="Search for groceries..."
                  className="h-12 w-full rounded-full border border-app-border bg-app-cream/60 pl-11 pr-4 text-sm outline-none focus:border-app-orange focus:bg-white focus:ring-2 focus:ring-app-orange/20"
                  onChange={(event) => setSearchInput(event.target.value)}
                />
              </div>
              <button className="h-12 rounded-full bg-app-orange px-6 text-sm font-semibold text-white hover:bg-app-orange-dark">
                Search
              </button>
            </form>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-app-text">
              {query ? `Results for “${query}”` : "All Products"}
            </h2>
            <p className="mt-1 text-sm text-app-text-light">
              {loading
                ? "Searching products..."
                : query
                  ? `${products.length} products found.`
                  : `${products.length} products found.`}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {query && (
              <button
                className="inline-flex items-center justify-center gap-2 rounded-full border border-app-border bg-white px-4 py-2 text-sm font-semibold text-app-text-light hover:bg-app-cream hover:text-app-text"
                onClick={clearSearch}
              >
                <XIcon className="size-4" />
                Clear
              </button>
            )}

            <div className="relative flex items-center gap-3">
              <label
                htmlFor="search-sort"
                className="whitespace-nowrap text-sm font-semibold text-app-text"
              >
                Sort by:
              </label>
              <select
                id="search-sort"
                value={sort}
                className="block w-52 appearance-none rounded-2xl border border-app-border bg-white px-4 py-2 pr-10 text-sm font-medium text-app-text shadow-sm focus:border-app-orange focus:ring-app-orange/20"
                onChange={(event) =>
                  updateSearchParams("sort", event.target.value)
                }
              >
                <option value="">Default</option>
                <option value="name">Name: A to Z</option>
                <option value="rating">Rating</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-app-text-light" />
            </div>
          </div>
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="flex min-h-80 items-center justify-center text-app-text-light">
              <AppLoading className="size-8" />
            </div>
          ) : products.length === 0 ? (
            <div className="flex min-h-100 flex-col items-center justify-center gap-4 rounded-3xl bg-white p-10 text-center">
              <PackageSearchIcon className="size-12 text-app-text-light" />
              <div>
                <h2 className="text-xl font-semibold">No results found</h2>
                <p className="mt-1 text-sm text-app-text-light">
                  Try another keyword or browse all products instead.
                </p>
                <Link
                  to="/products"
                  className="mt-5 inline-flex rounded-full bg-app-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-app-orange-dark"
                >
                  Browse Products
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
