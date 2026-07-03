"use client";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type FormData = {
  name: string;
  subtitle: string;
  price: number;
  category: string;
  stock?: number;
};

export default function EditProduct() {
  const params = useParams();
  const id = params.id as Id<"products">;

  const product = useQuery(api.products.getProduct, { id });
  const generateUploadUrl = useMutation(api.products.generateUploadUrl);
  const updateProduct = useMutation(api.products.updateProduct);
  const router = useRouter();

  const { register, handleSubmit, reset } = useForm<FormData>();
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        subtitle: product.subtitle,
        price: product.price,
        category: product.category,
        stock: product.stock,
      });
    }
  }, [product, reset]);

  const preview = filePreview ?? product?.imageUrl ?? null;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    if (selected) {
      setFilePreview(URL.createObjectURL(selected));
    }
  }

  async function onSubmit(data: FormData) {
    setUploading(true);
    try {
      let imageUrl = product?.imageUrl ?? "";

      if (file) {
        const uploadUrl = await generateUploadUrl();
        const result = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": file.type },
          body: file,
        });
        const { storageId } = await result.json();
        imageUrl = storageId;
      }

      await updateProduct({
        id,
        name: data.name,
        subtitle: data.subtitle,
        price: Number(data.price),
        imageUrl,
        category: data.category,
        stock: data.stock ? Number(data.stock) : undefined,
      });

      router.push("/admin/products");
    } catch (error) {
      console.error(error);
      alert("Something went wrong uploading the image.");
    } finally {
      setUploading(false);
    }
  }

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="px-4 md:px-0">
      <Link
        href="/admin/products"
        className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors mb-6"
      >
        <ArrowLeft size={14} />
        Back to Products
      </Link>

      <h1 className="text-2xl md:text-3xl text-gray-800 mb-6 md:mb-8">Edit Product</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5 w-full max-w-xl"
      >
        <div>
          <label className="text-xs uppercase text-gray-400">Name</label>
          <input
            {...register("name", { required: true })}
            className="w-full py-2 px-2 bg-gray-100 border-b focus:outline-none focus:border-b-blue-500"
          />
        </div>

        <div>
          <label className="text-xs uppercase text-gray-400">Subtitle</label>
          <input
            {...register("subtitle", { required: true })}
            className="w-full py-2 px-2 bg-gray-100 border-b focus:outline-none focus:border-b-blue-500"
          />
        </div>

        <div>
          <label className="text-xs uppercase text-gray-400">
            Product Image (leave empty to keep current)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full py-2 px-2 bg-gray-100 border-b focus:outline-none focus:border-b-blue-500"
          />
          {preview && (
            <div className="w-28 h-28 md:w-32 md:h-32 bg-gray-50 mt-3 flex items-center justify-center">
              <img src={preview} alt="Preview" className="max-h-full object-contain" />
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="text-xs uppercase text-gray-400">Price</label>
            <input
              type="number"
              step="0.01"
              {...register("price", { required: true })}
              className="w-full py-2 px-2 bg-gray-100 border-b focus:outline-none focus:border-b-blue-500"
            />
          </div>
          <div className="w-1/2">
            <label className="text-xs uppercase text-gray-400">Stock (optional)</label>
            <input
              type="number"
              {...register("stock")}
              className="w-full py-2 px-2 bg-gray-100 border-b focus:outline-none focus:border-b-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="text-xs uppercase text-gray-400">Category</label>
          <select
            {...register("category", { required: true })}
            className="w-full py-2 px-2 bg-gray-100 border-b focus:outline-none focus:border-b-blue-500 cursor-pointer"
          >
            <option value="casual">Casual</option>
            <option value="dress">Dress</option>
            <option value="sport">Sport</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="mt-4 bg-[#5c4a32] text-white py-4 uppercase tracking-widest hover:bg-[#4a3a28] transition-colors disabled:opacity-50 text-sm"
        >
          {uploading ? "Uploading..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}