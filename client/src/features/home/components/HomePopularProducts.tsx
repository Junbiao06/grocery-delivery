import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { dummyProducts } from "../assets";
import ProductCard from "@/features/products/components/ProductCard";

const HomePopularProducts = () => {
  return (
    <section className="py-12 mx-auto">
      <div className="flex justify-between">
        <div className="flex flex-col gap-y-2">
          <h2 className="text-3xl font-semibold">Popular Products</h2>
          <p className="text-md text-app-text-light">
            Top-rated products this season
          </p>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-x-2 text-sm font-semibold text-app-orange hover:text-app-orange-dark"
        >
          View All
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 xl:gap-10 pt-12">
        {dummyProducts.map((product, index) => {
          if (index >= 20) return null;
          return <ProductCard key={product._id} product={product} />;
        })}
      </div>
    </section>
  );
};

export default HomePopularProducts;
