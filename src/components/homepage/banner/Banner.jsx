import React from "react";
import { FiPlay } from "react-icons/fi";

const Banner = () => {
  return (
    <div className="w-full bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
        
        <div className="flex-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-[#f3efff] text-[#6322ef] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-[#6322ef] animate-pulse"></span>
            New: AI-Powered Tools Available
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-[#1f2937] leading-tight mb-6">
            Supercharge Your <br />
            Digital Workflow
          </h1>

          <p className="text-gray-500 text-lg md:text-xl leading-relaxed mb-8">
            Access premium AI tools, design assets, templates, and productivity 
            software—all in one place. Start creating faster today.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-[#6322ef] text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:bg-[#511ad6] transition-all">
              Explore Products
            </button>

            <button className="border-2 border-[#6322ef] text-[#6322ef] px-8 py-3.5 rounded-full font-bold flex items-center gap-2 hover:bg-[#f3efff] transition-all">
              <FiPlay className="text-lg" />
              Watch Demo
            </button>
          </div>
        </div>

       <div className="flex-1 flex justify-center lg:justify-end w-full">
  <img
    src="/assets/banner.png"
    alt="Digital Workflow Illustration"
    className="w-full max-w-md lg:max-w-xl object-cover rounded-2xl"
  />
</div>

      </div>
    </div>
  );
};

export default Banner;