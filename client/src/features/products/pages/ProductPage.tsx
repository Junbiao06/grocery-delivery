import { categoriesData, dummyProducts } from "@/features/home/assets";
import ProductCard from "@/features/products/components/ProductCard";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cartStore";
import {
  ArrowLeftIcon,
  ChevronRightIcon,
  HomeIcon,
  MinusIcon,
  PackageCheckIcon,
  PlusIcon,
  ShoppingCartIcon,
  StarIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const customerComments = [
  {
    id: 1,
    name: "Emily Carter",
    rating: 5,
    comment: "Fresh quality, clean packaging, and the delivery was quick.",
  },
  {
    id: 2,
    name: "Michael Lee",
    rating: 4,
    comment: "Good value for daily groceries. I would order this again.",
  },
  {
    id: 3,
    name: "Sophia Green",
    rating: 5,
    comment: "The product looked exactly like the photo and tasted great.",
  },
  {
    id: 4,
    name: "Daniel Brown",
    rating: 4,
    comment: "Nice freshness overall. The portion size was also reasonable.",
  },
  {
    id: 5,
    name: "Olivia Wilson",
    rating: 5,
    comment: "Very convenient for weekly shopping and the quality is stable.",
  },
  {
    id: 6,
    name: "James Miller",
    rating: 4,
    comment: "Good product. I would prefer slightly faster delivery next time.",
  },
];

const commentsPerPage = 3;

const ProductPage = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const { id } = useParams();
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  const setIsCartOpen = useCartStore((state) => state.setIsCartOpen);
  const [quantity, setQuantity] = useState(1);
  const [commentsPage, setCommentsPage] = useState(1);

  const product = dummyProducts.find(
    (item) => item._id === id || item.id === id,
  );

  const category = categoriesData.find(
    (item) => item.slug === product?.category,
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return dummyProducts
      .filter(
        (item) =>
          item.category === product.category && item._id !== product._id,
      )
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-app-cream px-4 py-12">
        <div className="mx-auto flex min-h-100 max-w-3xl flex-col items-center justify-center rounded-3xl bg-white p-10 text-center">
          <PackageCheckIcon className="size-12 text-app-text-light" />
          <h1 className="mt-4 text-2xl font-semibold">Product not found</h1>
          <p className="mt-2 text-sm text-app-text-light">
            This product may be unavailable or removed.
          </p>
          <button
            className="mt-6 rounded-full bg-app-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-app-green-light"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const savings = Math.max(0, product.originalPrice - product.price);
  const totalCommentsPages = Math.ceil(customerComments.length / commentsPerPage);
  const paginatedComments = customerComments.slice(
    (commentsPage - 1) * commentsPerPage,
    commentsPage * commentsPerPage,
  );

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-app-cream pb-32">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-4">
        <nav className="mb-4 text-sm" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-app-text-light">
            <li>
              <Link to="/" className="hover:text-app-green" aria-label="Home">
                <HomeIcon className="size-4" />
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4" />
            </li>
            <li>
              <Link to="/products" className="hover:text-app-green">
                Products
              </Link>
            </li>
            {category && (
              <>
                <li aria-hidden="true">
                  <ChevronRightIcon className="size-4" />
                </li>
                <li>
                  <Link
                    to={`/products?category=${category.slug}`}
                    className="hover:text-app-green"
                  >
                    {category.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4" />
            </li>
            <li className="font-medium text-app-text" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>

        <button
          className="mb-5 inline-flex items-center gap-2 text-md font-semibold text-app-text-light hover:text-app-green ml-5"
          onClick={() => navigate(-1)}
        >
          <ArrowLeftIcon className="size-4" />
          Back
        </button>

        <section className="flex gap-8 md:gap-14 rounded-3xl bg-white p-5 shadow-sm flex-col md:flex-row lg:p-8">
          <div className="overflow-hidden rounded-3xl bg-app-cream flex-2">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square h-full w-full object-contain p-8"
            />
          </div>

          <div className="flex flex-col justify-start gap-y-2 flex-3">
            <div className="mb-4 flex flex-wrap items-center gap-2 mt-4">
              {category && (
                <Link
                  to={`/products?category=${category.slug}`}
                  className="rounded-full bg-app-cream px-3 py-1 text-xs font-semibold text-app-text-light hover:text-app-green"
                >
                  {category.name}
                </Link>
              )}
              {product.isOrganic && (
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  Organic
                </span>
              )}
              {product.discount > 0 && (
                <span className="rounded-full bg-app-orange px-3 py-1 text-xs font-semibold text-white">
                  {product.discount}% OFF
                </span>
              )}
            </div>

            <h1 className="text-3xl font-semibold text-app-text sm:text-4xl mt-4 md:mt-6">
              {product.name}
            </h1>
            <div className="">
              <p className="mt-3 max-w-xl text-app-text-light">
                {product.description}
              </p>

              <div className="mt-4 flex items-center gap-2">
                <StarIcon className="size-5 fill-app-warning text-app-warning" />
                <span className="font-semibold">{product.rating}</span>
                <span className="text-sm text-app-text-light">
                  ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="text-4xl font-semibold text-app-text">
                {currency}
                {product.price.toFixed(2)}
              </span>
              <span className="pb-1 text-app-text-light">/ {product.unit}</span>
              {product.originalPrice > product.price && (
                <span className="pb-1 text-lg text-app-text-light line-through">
                  {currency}
                  {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            {savings > 0 && (
              <p className="mt-2 text-sm font-semibold text-app-orange">
                You save {currency}
                {savings.toFixed(2)} on this item.
              </p>
            )}

            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              <div className="flex w-fit items-center overflow-hidden rounded-full border border-app-border bg-app-cream/60">
                <button
                  className="p-3 text-app-text-light hover:bg-white hover:text-app-orange"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  aria-label="Decrease quantity"
                >
                  <MinusIcon className="size-4" />
                </button>
                <span className="min-w-12 text-center font-semibold">
                  {quantity}
                </span>
                <button
                  className="p-3 text-app-text-light hover:bg-white hover:text-app-orange"
                  onClick={() => setQuantity((value) => value + 1)}
                  aria-label="Increase quantity"
                >
                  <PlusIcon className="size-4" />
                </button>
              </div>
              <button
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-app-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-app-green-light"
                onClick={handleAddToCart}
              >
                <ShoppingCartIcon className="size-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </section>

        <section className="!mt-6 rounded-3xl bg-white p-5 shadow-sm sm:!mt-8 lg:!mt-10 lg:p-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Customer Comments</h2>
              <p className="mt-1 text-sm text-app-text-light">
                Real feedback from shoppers who bought this item.
              </p>
            </div>
            <span className="hidden rounded-full bg-app-cream px-4 py-2 text-sm font-semibold text-app-text-light sm:inline-flex">
              {product.reviewCount} reviews
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {paginatedComments.map((comment) => (
              <article
                key={comment.id}
                className="rounded-2xl border border-app-border p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-app-text">
                    {comment.name}
                  </h3>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: comment.rating }).map((_, index) => (
                      <StarIcon
                        key={index}
                        className="size-4 fill-app-warning text-app-warning"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm leading-6 text-app-text-light">
                  “{comment.comment}”
                </p>
              </article>
            ))}
          </div>

          {totalCommentsPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                className="rounded-full border border-app-border px-4 py-2 text-sm font-semibold text-app-text-light disabled:cursor-not-allowed disabled:opacity-40 hover:bg-app-cream"
                disabled={commentsPage === 1}
                onClick={() =>
                  setCommentsPage((page) => Math.max(1, page - 1))
                }
              >
                Prev
              </button>

              {Array.from({ length: totalCommentsPages }).map((_, index) => {
                const page = index + 1;

                return (
                  <button
                    key={page}
                    className={cn(
                      "size-10 rounded-full border border-app-border text-sm font-semibold transition",
                      commentsPage === page
                        ? "border-app-green bg-app-green text-white"
                        : "text-app-text-light hover:bg-app-cream",
                    )}
                    onClick={() => setCommentsPage(page)}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                className="rounded-full border border-app-border px-4 py-2 text-sm font-semibold text-app-text-light disabled:cursor-not-allowed disabled:opacity-40 hover:bg-app-cream"
                disabled={commentsPage === totalCommentsPages}
                onClick={() =>
                  setCommentsPage((page) =>
                    Math.min(totalCommentsPages, page + 1),
                  )
                }
              >
                Next
              </button>
            </div>
          )}
        </section>

        {relatedProducts.length > 0 && (
          <section className="!mt-8 sm:!mt-10 lg:!mt-12">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Related Products</h2>
                <p className="mt-1 text-sm text-app-text-light">
                  More picks from {category?.name || "this category"}.
                </p>
              </div>
              {category && (
                <Link
                  to={`/products?category=${category.slug}`}
                  className="text-sm font-semibold text-app-orange hover:text-app-orange-dark"
                >
                  View all
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
