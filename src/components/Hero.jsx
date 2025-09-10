import React from "react";
import heroImgWebp from "../assets/hero-model.webp"; // your model image
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      id="hero"
      className="bg-[#f5ebe0] h-screen flex flex-col-reverse md:flex-row items-center justify-center pb-4 px-6 md:px-16 gap-14"
    >
      {/* Left Text Content */}
      <div className="text-center md:text-left max-w-xl -pl-1 space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-[#3e3e3e] leading-tight">
          Discover Your Style <br />
          with <span className="text-[#d99382]">Vhikkie’s Collections</span>
        </h1>
        <p className="text-lg text-[#4a4a4a] sm:text-2xl max-w-[90%] sm:max-w-xl mx-auto text-left break-words leading-tight ">
          Premium unisex clothes, bags,
          <br /> shoes & accessories <br />— shop your look today.
        </p>
        <a href="#products">
          <button className="mt-4 px-6 py-3 bg-[#d99382] text-white rounded-md font-medium hover:bg-[#c87e6e] transition">
            Shop Now
          </button>
        </a>
      </div>

      {/* Right Image */}
      <div className="max-w-sm md:max-w-md">
        <img
          src={heroImgWebp}
          alt="Vhikkie’s Collections model"
          width="400"
          height="600"
          loading="eager"       
          decoding="async"
          className="w-full max-h-[600px] object-contain rounded-xl shadow-md"
        />
      </div>
    </motion.section>
  );
};

export default Hero;
