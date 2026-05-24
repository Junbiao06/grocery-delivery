import AppLoading from "@/components/ui/AppLoading";
import { categoriesData, dummyProducts } from "@/features/home/assets";
import { ArrowLeftIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";

type ProductFormData = {
  name: string;
  description: string;
  price: string;
  originalPrice: string;
  image: string;
  category: string;
  unit: string;
  stock: string;
  isOrganic: boolean;
};

const defaultFormData: ProductFormData = {
  name: "",
  description: "",
  price: "",
  originalPrice: "",
  image: "",
  category: "",
  unit: "",
  stock: "",
  isOrganic: false,
};

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<ProductFormData>(defaultFormData);

  const imagePreview = useMemo(() => {
    if (imageFile) return URL.createObjectURL(imageFile);
    return formData.image;
  }, [formData.image, imageFile]);

  useEffect(() => {
    if (!isEdit) return;

    const product = dummyProducts.find((item) => item._id === id);

    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: String(product.price),
        originalPrice: String(product.originalPrice),
        image: product.image,
        category: product.category,
        unit: product.unit,
        stock: String(product.stock),
        isOrganic: product.isOrganic,
      });
    }

    const timerId = window.setTimeout(() => setLoading(false), 400);
    return () => window.clearTimeout(timerId);
  }, [id, isEdit]);

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);

    window.setTimeout(() => {
      setSaving(false);
      toast.success(isEdit ? "Product updated" : "Product created");
      navigate("/admin/products");
    }, 500);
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
      <div className="flex items-center gap-4 border-b border-app-border px-6 py-5">
        <Link
          to="/admin/products"
          className="rounded-lg bg-zinc-100 p-2 text-zinc-500 hover:bg-zinc-200"
        >
          <ArrowLeftIcon className="size-5" />
        </Link>
        <h2 className="text-xl font-semibold text-app-text">
          {isEdit ? "Edit Product" : "New Product"}
        </h2>
      </div>

      <form className="space-y-6 p-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-app-text">
              Name
            </label>
            <input
              required
              type="text"
              value={formData.name}
              className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 outline-none focus:border-app-green focus:ring-1 focus:ring-app-green"
              onChange={(event) =>
                setFormData({ ...formData, name: event.target.value })
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-app-text">
              Category
            </label>
            <select
              required
              value={formData.category}
              className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 outline-none focus:border-app-green focus:ring-1 focus:ring-app-green"
              onChange={(event) =>
                setFormData({ ...formData, category: event.target.value })
              }
            >
              <option value="">Select a category</option>
              {categoriesData.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-app-text">
              Price
            </label>
            <input
              required
              type="number"
              min="0"
              step="0.01"
              value={formData.price}
              className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 outline-none focus:border-app-green focus:ring-1 focus:ring-app-green"
              onChange={(event) =>
                setFormData({ ...formData, price: event.target.value })
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-app-text">
              Original Price
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formData.originalPrice}
              className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 outline-none focus:border-app-green focus:ring-1 focus:ring-app-green"
              onChange={(event) =>
                setFormData({ ...formData, originalPrice: event.target.value })
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-app-text">
              Unit
            </label>
            <input
              required
              type="text"
              placeholder="e.g. kg, piece, liter"
              value={formData.unit}
              className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 outline-none focus:border-app-green focus:ring-1 focus:ring-app-green"
              onChange={(event) =>
                setFormData({ ...formData, unit: event.target.value })
              }
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-app-text">
              Stock
            </label>
            <input
              required
              type="number"
              min="0"
              value={formData.stock}
              className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 outline-none focus:border-app-green focus:ring-1 focus:ring-app-green"
              onChange={(event) =>
                setFormData({ ...formData, stock: event.target.value })
              }
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-app-text">
              Product Image
            </label>
            <div className="flex items-center gap-4">
              {imagePreview && (
                <div className="size-16 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-app-cream">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="w-full cursor-pointer rounded-lg border border-zinc-200 px-4 py-2.5 file:mr-4 file:rounded-lg file:border-0 file:bg-app-orange file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-app-orange-dark"
                onChange={(event) =>
                  setImageFile(event.target.files?.[0] || null)
                }
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-app-text">
              Description
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              className="w-full resize-none rounded-lg border border-zinc-200 px-4 py-2.5 outline-none focus:border-app-green focus:ring-1 focus:ring-app-green"
              onChange={(event) =>
                setFormData({ ...formData, description: event.target.value })
              }
            />
          </div>

          <label className="flex items-center gap-3 text-sm font-medium text-app-text">
            Organic
            <input
              type="checkbox"
              checked={formData.isOrganic}
              className="size-5 rounded border-zinc-300 accent-app-green"
              onChange={(event) =>
                setFormData({ ...formData, isOrganic: event.target.checked })
              }
            />
          </label>
        </div>

        <div className="flex justify-end border-t border-app-border pt-6">
          <button
            disabled={saving}
            type="submit"
            className="rounded-lg bg-app-orange px-6 py-2.5 font-medium text-white hover:bg-app-orange-dark disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;
