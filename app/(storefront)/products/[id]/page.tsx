import AddToBag from "@/components/addToBag";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { fetchQuery } from "convex/nextjs";
import Image from "next/image";
import Link from "next/link";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await fetchQuery(api.products.getProduct, {
    id: id as Id<"products">,
  });

  const products = await fetchQuery(api.products.getProducts);

  if (!product) {
    return <p>Loading...</p>;
  }

  const filteredProducts = products
    .filter(({ _id }) => _id !== product._id)
    .slice(0, 3);

  return (
    <div>
      {/* Product Hero */}
      <div className="flex flex-col md:flex-row md:h-screen items-center bg-gray-50">
        {/* Image */}
        <div className="relative w-full md:w-1/2 h-72 md:h-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-contain p-8 md:p-20"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col w-full md:w-1/2 py-8 px-6 md:py-12 md:px-12 gap-4 md:gap-5">
          <p className="text-xs uppercase tracking-widest text-gray-400">
            {product.category}
          </p>
          <h1 className="text-3xl md:text-5xl font-light">{product.name}</h1>
          <p className="text-gray-400">L.E {product.price}</p>
          <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
            A testament to the art of stillness. The Sovereign represents a
            decade of refinement, featuring a hand-finished 40mm case carved
            from a single block of surgical-grade steel. Its dial, a deep
            ivory enamel, resonates with the quiet confidence of classic
            horology.
          </p>
          <AddToBag product={product} />
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12 md:mt-20 px-4 md:px-0">
        <p className="text-2xl md:text-3xl text-center">The Art Of Curation</p>
        <div className="flex flex-wrap mt-8 md:mt-20">
          {filteredProducts.map((p) => (
            <Link
              href={`/products/${p._id}`}
              key={p._id}
              className="w-full md:w-1/3 px-2 md:px-4 mb-8 cursor-pointer group overflow-hidden"
            >
              <div className="w-full h-48 md:h-64 relative overflow-hidden bg-gray-50">
                <Image
                  src={p.imageUrl}
                  alt={p.name}
                  fill
                  className="object-contain p-5 transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col gap-1 mt-3">
                <p className="uppercase text-xs text-gray-400">{p.category}</p>
                <p className="text-sm">{p.name}</p>
                <p className="text-sm">L.E {p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}