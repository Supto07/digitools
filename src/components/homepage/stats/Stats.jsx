import React from "react";

const Stats = () => {
  return (
    <div className="container mx-auto px-4 my-20">
      <div className="bg-[#6322ef] rounded-3xl py-12 px-6 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0 text-white text-center">
        
        <div className="flex-1 w-full">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-2">50K+</h2>
          <p className="text-purple-100 text-sm md:text-base font-medium">Active Users</p>
        </div>

        <div className="hidden md:block w-[1px] h-16 bg-purple-400 opacity-50"></div>

        <div className="flex-1 w-full">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-2">200+</h2>
          <p className="text-purple-100 text-sm md:text-base font-medium">Premium Tools</p>
        </div>

        <div className="hidden md:block w-[1px] h-16 bg-purple-400 opacity-50"></div>

        <div className="flex-1 w-full">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-2">4.9</h2>
          <p className="text-purple-100 text-sm md:text-base font-medium">Rating</p>
        </div>

      </div>
    </div>
  );
};

export default Stats;