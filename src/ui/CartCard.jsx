import React from "react";

const CartCard = ({ product, handleRemoveProduct }) => {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
          <img
            src={`/assets/${product.image}`}
            alt={product.title || product.name}
            className="w-8 h-8 object-contain"
          />
        </div>
        <div>
          <h4 className="font-bold text-gray-800 text-base">{product.title || product.name}</h4>
          <p className="text-gray-400 text-sm font-medium">${product.price}</p>
        </div>
      </div>

      <button
        onClick={() => handleRemoveProduct(product)}
        className="text-red-500 hover:text-red-700 font-bold text-sm transition-colors"
      >
        Remove
      </button>
    </div>
  );
};

export default CartCard;