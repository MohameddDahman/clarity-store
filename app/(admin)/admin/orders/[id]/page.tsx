"use client";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"] as const;

const statusColors: Record<string, string> = {
  pending: "text-yellow-600 bg-yellow-50",
  processing: "text-blue-600 bg-blue-50",
  shipped: "text-purple-600 bg-purple-50",
  delivered: "text-green-600 bg-green-50",
  cancelled: "text-red-600 bg-red-50",
};

export default function OrderDetails() {
  const params = useParams();
  const id = params.id as Id<"orders">;

  const order = useQuery(api.orders.getOrder, { id });
  const updateStatus = useMutation(api.orders.updateOrderStatus);

  async function handleStatusChange(status: string) {
    await updateStatus({
      id,
      status: status as "pending" | "processing" | "shipped" | "delivered" | "cancelled",
    });
  }

  if (!order) return <p className="p-6">Loading...</p>;

  return (
    <div className="px-4 md:px-0">
      {/* Back link */}
      <Link
        href="/admin/orders"
        className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors mb-8 md:mb-12"
      >
        <ArrowLeft size={14} />
        Back to Orders
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8 md:mb-12">
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
            Order Details
          </p>
          <h1 className="text-lg md:text-3xl text-gray-800 break-all">
            #{order._id}
          </h1>
        </div>

        <select
          value={order.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          className={`text-xs uppercase tracking-widest px-3 py-2 rounded cursor-pointer w-full md:w-auto ${statusColors[order.status]}`}
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {/* Items */}
      <div className="flex flex-col gap-4 md:gap-6 mb-8 md:mb-12">
        {order.items.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-50 flex items-center justify-center flex-shrink-0">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="object-contain max-h-full w-auto"
                />
              </div>
              <div>
                <p className="text-sm text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 flex-shrink-0">
              L.E {(item.price * item.quantity).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 mb-8" />

      {/* Shipping address / Total amount */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
            Shipping Address
          </p>
          <p className="text-sm text-gray-700">
            {order.firstName} {order.lastName}
          </p>
          <p className="text-sm text-gray-700">{order.shippingAddress}</p>
          <p className="text-sm text-gray-700 mt-2">{order.customerPhone}</p>
        </div>

        <div className="md:text-right">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
            Total Amount
          </p>
          <p className="text-xl md:text-2xl text-gray-700">
            L.E {order.totalPrice.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}