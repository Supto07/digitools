import React, { useState } from "react";
import ProductCard from "../../../../ui/ProductCard";

const AvailableProducts = ({ products = [], cart = [], setCart }) => {
  const [activeTab, setActiveTab] = useState("products");

  const handleBuyNow = (product) => {
    const isExist = cart.find((item) => item.id === product.id);
    if (!isExist) {
      setCart([...cart, product]);
    } else {
      alert("This product is already in your cart!");
    }
  };

  const displayedProducts = activeTab === "products" 
    ? products 
    : cart;

  return (
    <div className="container mx-auto px-4 py-16">
      
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#1f2937] mb-4">
          Premium Digital Tools
        </h2>
        <p className="text-gray-500 text-sm md:text-base leading-relaxed">
          Choose from our curated collection of premium digital products designed 
          to boost your productivity and creativity.
        </p>
      </div>

      <div className="flex justify-center mb-16">
        <div className="bg-white border border-gray-100 rounded-full p-1.5 shadow-sm flex items-center gap-2">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${
              activeTab === "products"
                ? "bg-[#6322ef] text-white shadow-md"
                : "text-gray-600 hover:text-[#6322ef]"
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab("cart")}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${
              activeTab === "cart"
                ? "bg-[#6322ef] text-white shadow-md"
                : "text-gray-600 hover:text-[#6322ef]"
            }`}
          >
            Cart ({cart.length})
          </button>
        </div>
      </div>

      {displayedProducts.length === 0 ? (
        <div className="text-center text-gray-400 py-12 text-lg font-medium">
          {activeTab === "cart" ? "Your cart is empty!" : "No products available."}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cart={cart}
              setCart={setCart}
              handleBuyNow={handleBuyNow}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AvailableProducts;