import React from "react";
import { toast } from "react-toastify";

const ProductCard = ({ product, cart = [], setCart }) => {
 
  const isAlreadyInCart = cart.some((item) => item.id === product.id);

  const handleToggleCart = () => {
    if (!isAlreadyInCart) {
      setCart([...cart, product]);
      toast.success(`${product.title || product.name} added to cart!`);
    } else {
      
      const updatedCart = cart.filter((item) => item.id !== product.id);
      setCart(updatedCart);
      toast.error(`${product.title || product.name} removed from cart`);
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all relative flex flex-col justify-between">
      <div>
      
        {product.badge && (
          <span className={`absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-bold ${
            product.badge === "Best Seller" ? "bg-amber-50 text-amber-600" :
            product.badge === "Popular" ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"
          }`}>
            {product.badge}
          </span>
        )}

       
        <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 mb-6">
          <img
            src={`/assets/${product.image}`}
            alt={product.title || product.name}
            className="w-8 h-8 object-contain"
            onError={(e) => {
              e.target.src = "https://cdn-icons-png.flaticon.com/512/2592/2592317.png"; // ইমেজ না পেলে ফলব্যাক
            }}
          />
        </div>

       
        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title || product.name}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">{product.description}</p>

        
        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-3xl font-extrabold text-gray-900">${product.price}</span>
          <span className="text-gray-400 text-sm font-medium">/{product.period || "One-Time"}</span>
        </div>

        <div className="space-y-3 mb-8">
          {product.features && product.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 text-sm text-gray-600">
              <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
              </svg>
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

     
      <button
        onClick={handleToggleCart}
        className={`w-full py-3.5 rounded-2xl font-bold transition-all text-center ${
          isAlreadyInCart
            ? "bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-100"
            : "bg-[#6322ef] text-white hover:bg-[#511ad6] shadow-lg shadow-purple-100"
        }`}
      >
        {isAlreadyInCart ? "Added to Cart" : "Buy Now"}
      </button>
    </div>
  );
};

export default ProductCard;