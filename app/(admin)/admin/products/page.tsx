"use client";

import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { Id } from "@/convex/_generated/dataModel";
import Image from "next/image";
import Link from "next/link";

export default function AdminProducts() {
  const products = useQuery(api.products.getProducts);
  const deleteProduct = useMutation(api.products.deleteProduct);

  async function handleDelete(id: Id<"products">) {
    const confirmed = confirm("Are you sure you want to delete this product?");
    if (confirmed) {
      await deleteProduct({ id });
    }
  }

  return (
    <div className="px-4 md:px-0">
      <div className="flex justify-between items-center mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl text-gray-800">Products</h1>
        <Link
          href="/admin/products/new"
          className="bg-[#5c4a32] text-white px-4 md:px-6 py-2 md:py-3 text-xs uppercase tracking-widest hover:bg-[#4a3a28] transition-colors"
        >
          + Add product
        </Link>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-4 md:hidden">
        {products?.map((product) => (
          <div
            key={product._id}
            className="border border-gray-100 p-4 flex gap-4 items-start"
          >
            <div className="w-16 h-16 bg-gray-50 flex items-center justify-center flex-shrink-0">
              <Image
                src={product.imageUrl}
                alt={product.name}
                width={64}
                height={64}
                className="object-contain max-h-16 w-auto"
              />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p className="text-sm text-gray-800">{product.name}</p>
              <p className="text-xs text-gray-400 capitalize">{product.category}</p>
              <p className="text-xs text-gray-600">L.E {product.price.toLocaleString()}</p>
              <p className="text-xs text-gray-400">Stock: {product.stock ?? "—"}</p>
              <div className="flex gap-4 mt-2">
                <Link
                  href={`/admin/products/${product._id}`}
                  className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-800"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(product._id)}
                  className="text-xs uppercase tracking-widest text-gray-500 hover:text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <table className="w-full text-left hidden md:table">
        <thead>
          <tr className="border-b border-gray-200 text-xs uppercase tracking-widest text-gray-400">
            <th className="py-3 px-3">Image</th>
            <th className="py-3 px-3">Name</th>
            <th className="py-3 px-3">Category</th>
            <th className="py-3 px-3">Price</th>
            <th className="py-3 px-3">Stock</th>
            <th className="py-3 px-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products?.map((product) => (
            <tr key={product._id} className="border-b border-gray-100">
              <td className="py-3 px-3 align-middle">
                <div className="w-16 h-16 bg-gray-50 flex items-center justify-center">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={64}
                    height={64}
                    className="object-contain max-h-16 w-auto"
                  />
                </div>
              </td>
              <td className="py-3 px-3 align-middle">{product.name}</td>
              <td className="py-3 px-3 capitalize align-middle">{product.category}</td>
              <td className="py-3 px-3 align-middle">L.E {product.price.toLocaleString()}</td>
              <td className="py-3 px-3 align-middle">{product.stock ?? "—"}</td>
              <td className="py-3 px-3 align-middle">
                <div className="flex gap-4">
                  <Link
                    href={`/admin/products/${product._id}`}
                    className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-800"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="text-xs uppercase tracking-widest text-gray-500 hover:text-red-500"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}