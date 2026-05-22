import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categoriesData } from "../assets";

const HomeCategories = () => {
  return (
    <section className="py-12">
      <div className="mx-auto">
        <div className="flex justify-between">
          <div className="flex flex-col gap-y-2">
            <h2 className="text-3xl font-semibold">Browse Categories</h2>
            <p className="text-md text-app-text-light">
              Find exactly what you need using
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

        <div className="flex gap-x-12 pt-12 items-center overflow-x-scroll no-scrollbar">
          {categoriesData.map((category) => (
            <Link
              key={category.slug}
              to={`/products?category=${category.slug}`}
              className="group flex flex-col gap-y-2 items-center"
              onClick={() => window.scrollTo(0, 0)}
            >
              <div className="h-32 w-32 bg-app-orange/10 rounded-md group-hover:ring-2 ring-app-orange/30">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-contain group-hover:scale-105  p-4 transition"
                />
              </div>
              <span className="mt-4 text-sm font-semibold text-app-text">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeCategories;
