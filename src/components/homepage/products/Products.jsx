import React, { useState, use } from "react";
import CartProducts from "./CartProducts/CartProducts";
import ProductCard from "../../../ui/ProductCard";

const Products = ({ productsPromise, cart = [], setCart }) => {
  const [activeTab, setActiveTab] = useState("products");

 
  const products = use(productsPromise) || [];

  return (
    <div className="w-full bg-white py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        
       
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827] mb-4">
            Premium Digital Tools
          </h2>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            Choose from our curated collection of premium digital products designed 
            to boost your productivity and creativity.
          </p>
        </div>

        
        <div className="flex justify-center mb-16">
          <div className="bg-white border border-gray-200 rounded-full p-1.5 shadow-sm flex items-center gap-2">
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

       
        {activeTab === "products" ? (
          products.length === 0 ? (
            <div className="text-center text-gray-400 py-12 text-lg font-medium">
              No products available.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cart={cart}
                  setCart={setCart}
                />
              ))}
            </div>
          )
        ) : (
          <CartProducts cart={cart} setCart={setCart} />
        )}

      </div>
    </div>
  );
};

export default Products;