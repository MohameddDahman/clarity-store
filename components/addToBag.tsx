"use client";

import { CartContext } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";
import { useContext, useState } from "react";

type props = {
  product: {
    _id: string;
    imageUrl: string;
    name: string;
    price: number;
    subtitle: string
  };
};

export default function AddToBag({ product }: props) {
  const { addToCart } = useContext(CartContext) ?? {addToCart: () => {}};
  const [added, setAdded] = useState(false)
    const item = {...product, quantity: 1}
  return (
    <button onClick={() => {
        addToCart(item)
       setAdded(true);
       setTimeout(() => setAdded(false), 2000)

    }} className="w-full bg-[#5c4a32] text-white py-4 text-xs uppercase tracking-widest hover:bg-[#4a3a28] transition-colors">
      {added ? "Added to cart" :"Add to Bag"}
    </button>
  );
}
