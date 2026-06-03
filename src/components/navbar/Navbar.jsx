import React from "react";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = ({ cart = [] }) => {
  return (
    <nav className="w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        
        <div className="flex-none">
          <a href="#" className="text-3xl font-extrabold text-[#6322ef]">
            DigiTools
          </a>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <a href="#" className="hover:text-[#6322ef] transition-colors">Products</a>
          <a href="#" className="hover:text-[#6322ef] transition-colors">Features</a>
          <a href="#" className="hover:text-[#6322ef] transition-colors">Pricing</a>
          <a href="#" className="hover:text-[#6322ef] transition-colors">Testimonials</a>
          <a href="#" className="hover:text-[#6322ef] transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-gray-700 hover:text-[#6322ef] text-xl relative transition-colors">
            <FaShoppingCart />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>

          <a href="#" className="font-medium text-gray-700 hover:text-[#6322ef] transition-colors">
            Login
          </a>

          <button className="bg-gradient-to-r from-[#6322ef] to-[#8b5cf6] text-white px-6 py-2.5 rounded-full font-semibold shadow-md hover:opacity-90 transition-all">
            Get Started
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;