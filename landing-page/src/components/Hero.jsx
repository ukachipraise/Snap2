import React from "react";
import heroDesktop from "../assets/image-hero-desktop.png";
import heroMobile from "../assets/image-hero-mobile.png";
import Carousel from "./Carousel";

export default function Hero() {
  return (
    <section className="flex flex-col-reverse lg:flex-row items-center justify-between px-6 lg:px-20 py-12 lg:py-20 max-w-7xl mx-auto">
      {/* Left Content */}
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left mt-10 lg:mt-0">
        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
          Make remote work
        </h1>

        <p className="mt-6 text-gray-500 text-lg max-w-md">
          Get your team in sync, no matter your location. Streamline processes,
          create team rituals, and watch productivity soar.
        </p>

        {/* Button */}
        <button className="mt-8 bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-transparent hover:text-black border border-black transition duration-300">
          Learn more
        </button>

        {/* Client Carousel */}
        <div className="mt-12 w-full lg:w-[80%]">
          <Carousel />
        </div>
      </div>

      {/* Right Image */}
      <div className="w-full lg:w-[100%] flex justify-center lg:justify-end">
        <picture>
          <source media="(min-width: 104px)" srcSet={heroDesktop} />
          <img
            src={heroMobile}
            alt="Hero"
            className="w-full max-w-sm lg:max-w-none"/>
        </picture>
      </div>
    </section>
  );
}
