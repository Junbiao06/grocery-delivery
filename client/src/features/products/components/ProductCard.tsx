import type { Product } from "@/types";
import { useCartStore } from "@/stores/cartStore";
import { Plus, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
interface ProductProps {
  product: Product;
}

const ProductCard = ({ product }: ProductProps) => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";

  const addToCart = useCartStore((state) => state.addToCart);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    addToCart(product);
  };

  const navigate = useNavigate();
  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow hover:shadow-md
    animate-fade-in cursor-pointer transition-all duration-300"
      onClick={() => navigate(`/products/${product._id}`)}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full group-hover:scale-110 object-cover transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-orange-500 text-white text-sm font-bold py-1 px-3 rounded-full">
          {product.discount > 0 && (
            <span className="text-white">{product.discount}% OFF</span>
          )}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-md">{product.name}</h3>
        {product.rating > 0 && (
          <div className="flex items-center gap-0.5">
            <Star className="size-4 fill-yellow-300 text-yellow-300" />
            <span>{product.rating}</span>
            <span>({product.reviewCount})</span>
          </div>
        )}
        <div className="flex justify-between mt-4">
          <div className="flex items-baseline">
            <span className="text-lg font-semibold">
              {currency}
              {product.price.toFixed(1)}
            </span>
            <span className="text-sm text-app-text-light">
              / {product.unit}
            </span>
          </div>
          <button
            className="h-8 w-8 rounded-full bg-app-orange text-white hover:bg-app-orange-dark cursor-pointer flex items-center justify-center transition-colors"
            onClick={handleClick}
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
