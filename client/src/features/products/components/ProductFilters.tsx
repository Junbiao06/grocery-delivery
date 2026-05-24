import { categoriesData } from "@/features/home/assets";
import { cn } from "@/lib/utils";
import { Minus } from "lucide-react";

type ProductFiltersProps = {
  category: string;
  organic: string;
  minPrice: string;
  maxPrice: string;
  hasFilters: boolean;
  updateFilter: (key: string, value: string) => void;
  clearFilters: () => void;
};

const ProductFilters = ({
  category,
  organic,
  minPrice,
  maxPrice,
  hasFilters,
  updateFilter,
  clearFilters,
}: ProductFiltersProps) => {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-app-text">Filters</h2>
          {hasFilters && (
            <button
              className="rounded-full border border-app-border bg-white px-4 py-2 text-sm font-semibold text-app-text-light shadow-sm transition-colors hover:border-app-orange/40 hover:bg-app-orange/10 hover:text-app-orange"
              onClick={clearFilters}
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-app-text">Categories</h3>
        <div className="space-y-1">
          <button
            className={cn(
              "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm",
              !category
                ? "bg-app-green text-white"
                : "text-app-text-light hover:bg-app-cream hover:text-app-text",
            )}
            onClick={() => updateFilter("category", "")}
          >
            All Products
          </button>
          {categoriesData.map((item) => (
            <button
              key={item.slug}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm",
                category === item.slug
                  ? "bg-app-green text-white"
                  : "text-app-text-light hover:bg-app-cream hover:text-app-text",
              )}
              onClick={() => updateFilter("category", item.slug)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-3 rounded-xl border border-app-border px-3 py-3 text-sm">
        <input
          type="checkbox"
          checked={organic === "true"}
          onChange={(event) =>
            updateFilter("organic", event.target.checked ? "true" : "")
          }
          className="size-4 accent-app-green"
        />
        Organic only
      </label>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-app-text">
          Price Range
        </h3>
        <div className="flex items-center gap-3">
          <input
            type="text"
            min="0"
            placeholder="Min"
            value={minPrice}
            className="w-full rounded-xl border border-app-border bg-white px-3 py-2 text-sm"
            onChange={(event) => updateFilter("minPrice", event.target.value)}
          />
          <Minus className="size-6" />
          <input
            type="text"
            min="0"
            placeholder="Max"
            value={maxPrice}
            className="w-full rounded-xl border border-app-border bg-white px-3 py-2 text-sm"
            onChange={(event) => updateFilter("maxPrice", event.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;
