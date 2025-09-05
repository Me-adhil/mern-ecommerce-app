import React from "react";
import { assets, features } from "../assets/assets";

const BottomBanner = () => {
  return (
    <div className="relative mt-24">
      <img
        src={assets.bottom_banner_image}
        className="hidden md:block w-full"
        alt=""
      />
      <img
        src={assets.bottom_banner_image_sm}
        className="md:hidden block w-full"
        alt=""
      />
      <div className="absolute inset-0 flex flex-col md:items-end md:justify-center items-center pt-16 md:pt-0 md:pr-24">
        <div >
          <h1 className="text-primary text-2xl md:text-3xl mb-6 font-bold">
            Why we are best ?
          </h1>
          {features.map((features, index) => (
            <div key={index} className="flex items-center gap-4 mt-2">
              <img className="w-9 md:w-11" src={features.icon} alt="" />
              <div>
                <h3 className="text-lg md:text-lg font-semibold">
                  {features.title}
                </h3>
                <p className="text-xs md:text-sm ">
                  {features.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomBanner;
