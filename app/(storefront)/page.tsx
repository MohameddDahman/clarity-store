"use client";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function Home() {
  const products = useQuery(api.products.getProducts);

  return (
    <main>
      {/* header */}
     <div className="flex flex-col gap-2 md:gap-4 items-center mt-6 md:mt-10 mb-8 md:mb-12 px-4">
  <h1 className="text-4xl md:text-6xl text-center">Curated Collections</h1>
  <p className="text-center text-xs md:text-sm text-gray-400 max-w-xs md:max-w-none">
    Discover timepieces that embody our philosophy of stillness and
    precision. Each watch is a narrative of craftsmanship.
  </p>
</div>
      {/* filter */}

      <div className="flex justify-between items-center border-t border-b border-gray-200 py-3 mb-8">
        <div className="flex gap-10 text-gray-400">
          <p>Material</p>
          <p>Design</p>
        </div>
        <div className="">
          <p className="text-gray-400">
            Showing {products?.length} Timepiece
            {`${products?.length === 1 ? "" : "s"}`}
          </p>
        </div>
      </div>

      {/* products */}

      <div className="flex flex-wrap">
        {products?.map((product) => (
          <div
            key={product._id}
            className="w-full sm:w-1/2 lg:w-1/3 p-4 cursor-pointer group"
            onClick={() => redirect(`/products/${product._id}`)}
          >
            {/* Image */}
            <div
              className="bg-gray-100 relative w-full"
              style={{ paddingBottom: "100%" }}
            >
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-contain p-6 transition-all duration-300 group-hover:scale-105"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col gap-1 mt-3">
              <p className="uppercase text-sm group-hover:text-gray-500 transition line-clamp-1">
                {product.name}
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-400 line-clamp-1">
                {product.subtitle}
              </p>
            </div>

            {/* Price Row */}
            <div className="flex justify-between items-center mt-2">
              <p className="text-sm">L.E {product.price.toLocaleString()}</p>
              <Link
                href={`/products/${product._id}`}
                className="text-xs uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
