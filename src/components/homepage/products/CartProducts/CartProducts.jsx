import React from "react";
import CartCard from "../../../../ui/CartCard";
import { toast } from "react-toastify";

const CartProducts = ({ cart = [], setCart }) => {
  const handleRemoveProduct = (product) => {
    const remainingProducts = cart.filter((item) => item.id !== product.id);
    setCart(remainingProducts);
    toast.error(`${product.title || product.name} removed`);
  };

  const handleCheckout = () => {
    setCart([]);
    toast.success("Checkout successful");
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="w-full bg-white">
      {cart.length === 0 ? (
        <div className="h-[400px] flex justify-center items-center flex-col text-center">
          <h2 className="text-3xl font-bold text-gray-800">Your cart is empty</h2>
          <p className="text-gray-500 mt-3">Go to products section and add products</p>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Your Cart</h3>

          <div className="divide-y divide-gray-100 mb-6">
            {cart.map((product) => (
              <CartCard
                key={product.id}
                product={product}
                handleRemoveProduct={handleRemoveProduct}
              />
            ))}
          </div>

          <div className="border-t border-gray-100 pt-5 flex items-center justify-between">
            <span className="text-gray-500 font-semibold text-lg">Total:</span>
            <span className="text-3xl font-extrabold text-gray-900">${totalPrice}</span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full bg-[#6322ef] text-white py-4 rounded-2xl font-bold mt-6 hover:bg-[#511ad6] transition-all text-center shadow-lg shadow-purple-100"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartProducts;