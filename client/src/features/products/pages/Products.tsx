import AppLoading from "@/components/ui/AppLoading";
import { categoriesData, dummyProducts } from "@/features/home/assets";
import ProductCard from "@/features/products/components/ProductCard";
import ProductFilters from "@/features/products/components/ProductFilters";
import { scrollLock } from "@/lib/scrollLock";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  FilterIcon,
  HomeIcon,
  PackageSearchIcon,
  ChevronLeftIcon,
  XIcon,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

const Products = () => {
  const productsPerPage = 12;
  const [searchParams, setsearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const category = searchParams.get("category") || "";
  const organic = searchParams.get("organic") || "";
  const sort = searchParams.get("sort") || "";
  const page = searchParams.get("page") || "1";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  const fetchProducts = async () => {
    setLoading(true);

    let filteredProducts = dummyProducts.filter(
      (product) => product.category === category || category === "",
    );

    if (organic) {
      filteredProducts = filteredProducts.filter(
        (product) => product.isOrganic,
      );
    }

    if (minPrice) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price >= Number(minPrice),
      );
    }

    if (maxPrice) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price <= Number(maxPrice),
      );
    }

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
  };

  useEffect(() => {
    setLoading(true);
    fetchProducts();
    window.scrollTo({ top: 0, behavior: "smooth" });

    const timerId = window.setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => window.clearTimeout(timerId);
  }, [category, organic, sort, page, minPrice, maxPrice]);

  useEffect(() => {
    if (mobileFiltersOpen) {
      return scrollLock();
    }
  }, [mobileFiltersOpen]);

  const updateFilter = (key: string, value: string) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    if (value) {
      newSearchParams.set(key, value);
    } else {
      newSearchParams.delete(key);
    }

    if (key !== "page") {
      newSearchParams.set("page", "1");
    }

    setsearchParams(newSearchParams);
  };

  const clearFilters = () => {
    setsearchParams(new URLSearchParams());
  };

  const activeCategory = categoriesData.find((c) => c.slug === category);
  const hasFilters = !!(category || organic || sort || minPrice || maxPrice);
  const currentPage = Math.max(1, Number(page) || 1);
  const totalPages = Math.max(1, Math.ceil(products.length / productsPerPage));
  const paginatedProducts = products.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage,
  );

  useEffect(() => {
    if (products.length > 0 && currentPage > totalPages) {
      updateFilter("page", String(totalPages));
    }
  }, [currentPage, products.length, totalPages]);

  return (
    <div className="min-h-screen bg-app-cream mb-32">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-sm mb-4" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-app-text-light">
            <li>
              <Link to="/" className="hover:text-app-green" aria-label="Home">
                <HomeIcon className="size-4" />
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4" />
            </li>
            <li>
              <Link
                to="/products"
                className={cn(
                  "font-medium",
                  category
                    ? "text-app-text-light hover:text-app-green"
                    : "text-app-text",
                )}
              >
                All Products
              </Link>
            </li>
            {activeCategory && (
              <>
                <li aria-hidden="true">
                  <ChevronRightIcon className="size-4" />
                </li>
                <Link
                  to={`/products?category=${category}`}
                  className="font-medium text-app-text"
                  aria-current="page"
                >
                  {activeCategory.name}
                </Link>
              </>
            )}
          </ol>
        </nav>
        <div className="flex gap-8 xl:gap-10">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 shrink-0 bg-white rounded-3xl px-6 py-6 mt-4 shadow-sm h-fit">
            <ProductFilters
              category={category}
              organic={organic}
              minPrice={minPrice}
              maxPrice={maxPrice}
              hasFilters={hasFilters}
              updateFilter={updateFilter}
              clearFilters={clearFilters}
            />
          </aside>

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="">
                <h1 className="text-2xl font-semibold space-y-2">
                  {activeCategory?.name || "All Products"}
                </h1>
                <p className="text-md text-app-text-light">
                  {loading
                    ? "Loading products..."
                    : `${products.length} products found.`}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <button
                  className="inline-flex items-center gap-2 rounded-full border border-app-border bg-white px-4 py-2 text-sm font-semibold text-app-text lg:hidden"
                  onClick={() => setMobileFiltersOpen(true)}
                >
                  <FilterIcon className="size-4" />
                  Filters
                </button>

                <div className="relative flex items-center gap-2 md:gap-4">
                  <label
                    htmlFor="sort"
                    className="whitespace-nowrap text-sm font-semibold text-app-text"
                  >
                    Sort by:
                  </label>
                  <select
                    name="sort"
                    id="sort"
                    value={sort}
                    className="block w-48 appearance-none rounded-2xl border border-app-border bg-white px-4 py-2 pr-10 text-sm font-medium text-app-text shadow-sm focus:border-app-green focus:ring-app-green"
                    onChange={(e) => updateFilter("sort", e.target.value)}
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
                <div className="flex min-h-100 flex-col items-center justify-center rounded-3xl bg-white p-10 text-center gap-4">
                  <PackageSearchIcon className="size-10" />
                  <div className="">
                    <h2 className="text-xl font-semibold">No products found</h2>
                    <p className="mt-1 text-sm text-app-text-light">
                      Try adjusting your filters or search terms.
                    </p>
                    <button
                      className="mt-4 rounded-full bg-app-green px-4 py-2 text-sm font-semibold text-white"
                      onClick={clearFilters}
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
                    {paginatedProducts.map((product) => (
                      <ProductCard key={product._id} product={product} />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl bg-white px-5 py-4 shadow-sm sm:flex-row">
                      <p className="text-sm text-app-text-light">
                        Showing {(currentPage - 1) * productsPerPage + 1}-
                        {Math.min(
                          currentPage * productsPerPage,
                          products.length,
                        )}{" "}
                        of {products.length}
                      </p>

                      <div className="flex items-center gap-2">
                        <button
                          className="inline-flex size-10 items-center justify-center rounded-full border border-app-border text-app-text-light hover:bg-app-cream disabled:cursor-not-allowed disabled:opacity-40"
                          disabled={currentPage === 1}
                          onClick={() =>
                            updateFilter("page", String(currentPage - 1))
                          }
                          aria-label="Previous page"
                        >
                          <ChevronLeftIcon className="size-4" />
                        </button>

                        {Array.from({ length: totalPages }, (_, index) => {
                          const pageNumber = index + 1;

                          return (
                            <button
                              key={pageNumber}
                              className={cn(
                                "size-10 rounded-full text-sm font-semibold",
                                currentPage === pageNumber
                                  ? "bg-app-green text-white"
                                  : "border border-app-border bg-white text-app-text-light hover:bg-app-cream hover:text-app-text",
                              )}
                              onClick={() =>
                                updateFilter("page", String(pageNumber))
                              }
                            >
                              {pageNumber}
                            </button>
                          );
                        })}

                        <button
                          className="inline-flex size-10 items-center justify-center rounded-full border border-app-border text-app-text-light hover:bg-app-cream disabled:cursor-not-allowed disabled:opacity-40"
                          disabled={currentPage === totalPages}
                          onClick={() =>
                            updateFilter("page", String(currentPage + 1))
                          }
                          aria-label="Next page"
                        >
                          <ChevronRightIcon className="size-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        <div
          className={cn(
            "fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 lg:hidden",
            mobileFiltersOpen
              ? "opacity-100"
              : "pointer-events-none opacity-0",
          )}
          onClick={() => setMobileFiltersOpen(false)}
        />
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-4/5 max-w-sm overflow-y-auto bg-white p-6 shadow-2xl transition-transform duration-300 ease-out lg:hidden",
            mobileFiltersOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Product Filters</h2>
            <button
              className="rounded-full p-2 hover:bg-app-cream"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close filters"
            >
              <XIcon className="size-5" />
            </button>
          </div>
          <ProductFilters
            category={category}
            organic={organic}
            minPrice={minPrice}
            maxPrice={maxPrice}
            hasFilters={hasFilters}
            updateFilter={updateFilter}
            clearFilters={clearFilters}
          />
          <button
            className="mt-6 w-full rounded-full bg-app-green px-4 py-3 text-sm font-semibold text-white"
            onClick={() => setMobileFiltersOpen(false)}
          >
            Show {products.length} products
          </button>
        </aside>
      </div>
    </div>
  );
};

export default Products;
