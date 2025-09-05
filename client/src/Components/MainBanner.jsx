import React from "react";
import { assets } from "../assets/assets";

const MainBanner = () => {
  return (
    <section className="relative w-full">
      {/* Responsive Background Images */}
      <img
        src={assets.main_banner_bg}
        alt="Main banner background"
        className="w-full hidden md:block"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="Mobile banner background"
        className="w-full block md:hidden"
      />

      {/* Banner Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-end md:justify-center pl-8 pb-10 pt-0 md:pt-6 md:items-start pr-8 md:pr-0 md:pl-15 lg:pl-20 lg:w-140 md:w-90">
        <h1 className="text-4xl md:text-3xl lg:text-5xl text-center md:text-left font-bold text-black max-w-3xl">
          Freshness you can Trust, Saving you will Love
        </h1>

        {/* Call-to-Action Buttons */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-3 pt-4">
          <button className="px-4 py-2 text-base rounded bg-primary text-white">
            Shop Now
          </button>
          <button className="hidden md:flex items-center px-4 py-2 text-sm text-black hover:bg-primary/10 rounded group">
            Explore Deals
            <img
              src={assets.black_arrow_icon}
              alt="arrow icon"
              className="ml-2 transform group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default MainBanner;
