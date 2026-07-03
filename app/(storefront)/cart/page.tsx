"use client";

import { CartContext } from "@/context/CartContext";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";

export default function Cart() {
  const {
    cart,
    increaseQuantity,
    totalPrice,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext) ?? {
    cart: [],
    increaseQuantity: () => {},
    decreaseQuantity: () => {},
    removeFromCart: () => {},
    totalPrice: 0,
  };

  const products = useQuery(api.products.getProducts);
  const settings = useQuery(api.settings.getSettings);
  const shippingPrice = settings?.shippingPrice ?? 0;
  const grandTotal = totalPrice + shippingPrice;

  const suggestedProducts = products?.filter(
    (product) => !cart.some((item) => item._id === product._id)
  );

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <p className="text-2xl md:text-3xl text-gray-600">Your collection is empty</p>
        <p className="text-sm text-gray-400 max-w-sm">
          Discover timepieces that embody our philosophy of stillness and precision.
        </p>
        <Link
          href="/"
          className="mt-4 bg-[#5c4a32] text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-[#4a3a28] transition-colors"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-0">
      {/* Header */}
      <div className="mt-8 md:mt-12 flex flex-col gap-3">
        <h2 className="text-4xl md:text-7xl text-gray-700">Your Collection</h2>
        <p className="text-sm text-gray-400">
          Review your selected timepieces before proceeding.
        </p>
      </div>

      {/* Cart + Summary */}
      <div className="flex flex-col md:flex-row gap-6 mt-10 mb-20">
        {/* Cart Items */}
        <div className="w-full md:w-3/4 flex flex-col gap-3">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border border-gray-200 rounded-2xl p-2"
            >
              <div className="flex items-center gap-2">
                <div className="w-20 h-20 md:w-40 md:h-40 relative flex-shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-sm md:text-xl uppercase">{item.name}</p>
                  <p className="text-xs md:text-sm mt-1 text-gray-300">
                    {item.subtitle}
                  </p>
                  <div className="flex items-center gap-4 md:gap-10 mt-3 md:mt-5">
                    <p className="flex gap-3 md:gap-6 items-center text-gray-500 border px-2 md:px-3 py-1 rounded-xl border-gray-300 text-sm">
                      <button onClick={() => decreaseQuantity(item._id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item._id)}>+</button>
                    </p>
                    <button
                      className="flex hover:text-red-500 transition-all items-center gap-1"
                      onClick={() => removeFromCart(item._id)}
                    >
                      <Trash2 size={16} strokeWidth={1.5} />
                      <span className="uppercase text-xs hidden md:block">remove</span>
                    </button>
                  </div>
                </div>
              </div>
              <p className="mr-2 md:mr-5 text-sm md:text-base">
                L.E {item.price * item.quantity}
              </p>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 flex flex-col justify-between p-6 w-full md:w-1/4 md:max-h-[450px]">
          <h1 className="border-b pb-4">Order Summary</h1>
          <div className="flex flex-col gap-1 border-b pb-6 mt-4">
            <p className="flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span>L.E {totalPrice.toLocaleString()}</span>
            </p>
            <p className="flex items-center justify-between text-sm">
              <span>Shipping</span>
              <span>
                {shippingPrice === 0
                  ? "Free"
                  : `L.E ${shippingPrice.toLocaleString()}`}
              </span>
            </p>
          </div>
          <p className="flex items-center justify-between mt-4">
            <span>Total</span>
            <span className="text-2xl md:text-4xl text-gray-600">
              L.E {grandTotal.toLocaleString()}
            </span>
          </p>
          <Link
            href="/checkout"
            className="w-full bg-[#5c4a32] text-white py-4 text-xs uppercase tracking-widest hover:bg-[#4a3a28] transition-colors text-center rounded block mt-6"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>

      {/* You May Also Like */}
      <div className="mt-5 mb-8">
        <p className="uppercase text-gray-600 text-2xl md:text-3xl">
          You may also like
        </p>
        <p className="text-sm text-gray-400 mt-2">
          Complements for your growing collection.
        </p>
      </div>
      <div className="flex flex-wrap mb-10">
        {suggestedProducts?.map((product) => (
          <Link
            key={product._id}
            href={`/products/${product._id}`}
            className="w-1/2 md:w-1/3 px-2 mb-6 flex flex-col gap-2"
          >
            <div className="w-full h-32 md:h-40 relative">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-sm text-gray-400">{product.name}</p>
              <p className="text-sm text-gray-400">L.E {product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}