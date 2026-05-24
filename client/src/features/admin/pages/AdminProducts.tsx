import AppLoading from "@/components/ui/AppLoading";
import { dummyProducts } from "@/features/home/assets";
import type { Product } from "@/types";
import { EditIcon, PlusIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AdminProducts = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProducts(dummyProducts);

    const timerId = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timerId);
  }, []);

  const handleMarkOutOfStock = (id: string, name: string) => {
    if (!window.confirm(`Mark "${name}" as out of stock?`)) return;

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product._id === id ? { ...product, stock: 0 } : product,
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
    <div className="overflow-hidden rounded-2xl border border-app-border bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-app-border px-6 py-5">
        <h2 className="text-xl font-semibold text-app-text">Products</h2>
        <Link
          to="/admin/products/new"
          className="flex items-center gap-2 rounded-xl bg-app-green px-4 py-2 text-sm font-medium text-white hover:bg-app-green-light"
        >
          <PlusIcon className="size-4" />
          Add Product
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-app-cream/50 text-xs font-semibold uppercase text-app-text-light">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-app-border">
            {products.map((product) => (
              <tr
                key={product._id}
                className="transition-colors hover:bg-zinc-50/50"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-12 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold text-app-text">
                        {product.name}
                      </p>
                      <p className="text-xs text-app-text-light">
                        {product.category || "Uncategorized"}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium">
                  {currency}
                  {product.price.toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      product.stock > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.stock > 0
                      ? `${product.stock} in stock`
                      : "Out of stock"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/admin/products/${product._id}/edit`}
                      className="rounded-lg bg-zinc-100 p-2 text-zinc-500 hover:bg-orange-50 hover:text-app-orange"
                      aria-label={`Edit ${product.name}`}
                    >
                      <EditIcon className="size-4" />
                    </Link>
                    <button
                      className="rounded-lg bg-zinc-100 p-2 text-zinc-500 hover:bg-red-50 hover:text-red-600"
                      onClick={() =>
                        handleMarkOutOfStock(product._id, product.name)
                      }
                      aria-label={`Mark ${product.name} out of stock`}
                    >
                      <XIcon className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
