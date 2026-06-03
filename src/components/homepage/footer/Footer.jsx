import React from "react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-white pt-20 pb-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-gray-800 pb-16">
        
        <div className="lg:col-span-1">
          <h2 className="text-3xl font-extrabold tracking-tight">DigiTools</h2>
          <p className="mt-4 text-gray-400 text-sm leading-relaxed">
            Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of powerful tools.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-5 text-gray-200">Product</h3>
          <div className="flex flex-col space-y-3.5 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">Templates</a>
            <a href="#" className="hover:text-white transition-colors">Integrations</a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-5 text-gray-200">Company</h3>
          <div className="flex flex-col space-y-3.5 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Blog</a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
            <a href="#" className="hover:text-white transition-colors">Press</a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-5 text-gray-200">Resources</h3>
          <div className="flex flex-col space-y-3.5 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">Help Center</a>
            <a href="#" className="hover:text-white transition-colors">Community</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-base mb-5 text-gray-200">Social Links</h3>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-full bg-white text-gray-900 flex items-center justify-center hover:opacity-90 transition-opacity">
              <FaInstagram className="text-lg" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white text-gray-900 flex items-center justify-center hover:opacity-90 transition-opacity">
              <FaFacebookF className="text-base" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white text-gray-900 flex items-center justify-center hover:opacity-90 transition-opacity">
              <FaXTwitter className="text-base" />
            </a>
          </div>
        </div>

      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
        <div>
          © 2026 Digitools. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;