import { SiAppstore, SiGoogle } from "@icons-pack/react-simple-icons";
import { Smartphone } from "lucide-react";
import { homePromoBannerData } from "../assets";

const HomePromoBanner = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 my-12 bg-green-950 rounded-2xl flex flex-col text-white justify-between gap-10 lg:flex-row">
      <div className="absolute left-6 top-8 inline-flex items-center gap-x-2 rounded-full bg-app-orange/20 px-3 py-1 text-sm font-medium text-app-orange sm:left-8 lg:left-12">
        <Smartphone className="size-4" />
        Mobile app
      </div>

      {/* Left Side */}
      <div className="flex flex-col flex-1 items-start justify-center xl:px-10 gap-y-4 pt-12">
        <h3 className="text-3xl text-center md:text-start font-semibold">
          {homePromoBannerData.title}
        </h3>
        <p className="text-white/80 text-center md:text-start">
          {homePromoBannerData.description}
        </p>
        <div className="flex gap-4 mt-6">
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-green-950 hover:bg-blue-300 cursor-pointer">
            <SiAppstore className="size-6" />
            <span className="font-medium text-lg">App Store</span>
          </button>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 cursor-pointer">
            <SiGoogle className="size-6" />
            <span className="font-medium text-lg">Google Play</span>
          </button>
        </div>
      </div>
      {/* Right Side */}
      <div className="flex-1">
        <img
          src={homePromoBannerData.image}
          alt=""
          className="w-full h-full p-8"
        />
      </div>
    </section>
  );
};

export default HomePromoBanner;
