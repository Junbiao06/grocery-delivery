import heroImage from "@/assets/hero.jpeg";
import { ArrowRight, LeafIcon } from "lucide-react";
import { Link } from "react-router-dom";

const HomeHero = () => {
  return (
    <section className="relative min-h-132 w-full overflow-hidden rounded-3xl flex items-center mb-12">
      <img
        src={heroImage}
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-app-green via-app-green65 to-transparent" />

      <div className="relative z-10 text-white max-w-2xl px-8 sm:px-12 lg:px-18">
        <span className="inline-flex items-center gap-x-2 text-sm font-medium mb-4 bg-app-orange/20 rounded-full px-3 py-1 text-app-orange">
          <LeafIcon className="size-4" />
          Farm-Fresh & Organic
        </span>
        <h1 className="text-5xl font-bold mb-4 leading-snug">
          <span>Nourish your home with </span>
          <span className="text-app-orange">Earth's finest</span>
        </h1>
        <p className="text-md text-white/80 w-4/5">
          Fresh, organic groceries delivered from local farms to your doorstep.
          Quality you can taste, convenience you deserve.
        </p>
        <div className="flex items-center gap-x-4">
          <Link
            to="/products"
            className="bg-orange-400 px-4 md:px-6 lg:px-8 py-3 rounded-full mt-12 font-semibold hover:bg-orange-500 transition-colors flex items-center justify-center gap-x-2"
          >
            Shop Now
            <ArrowRight className="size-4" />
          </Link>
          <Link
            to="/products"
            className="bg-white/10 px-4 md:px-6 lg:px-8 py-3 rounded-full mt-12 font-semibold hover:bg-white/20 transition-colors border border-white/20"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
