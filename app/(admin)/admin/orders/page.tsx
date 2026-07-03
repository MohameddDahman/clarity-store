"use client";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import Link from "next/link";

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"] as const;

const statusColors: Record<string, string> = {
  pending: "text-yellow-600 bg-yellow-50",
  processing: "text-blue-600 bg-blue-50",
  shipped: "text-purple-600 bg-purple-50",
  delivered: "text-green-600 bg-green-50",
  cancelled: "text-red-600 bg-red-50",
};

export default function AdminOrders() {
  const orders = useQuery(api.orders.getOrders);
  const updateStatus = useMutation(api.orders.updateOrderStatus);

  async function handleStatusChange(id: Id<"orders">, status: string) {
    await updateStatus({
      id,
      status: status as "pending" | "processing" | "shipped" | "delivered" | "cancelled",
    });
  }

  if (orders === undefined) {
    return (
      <div>
        <h1 className="text-2xl md:text-3xl text-gray-800 mb-8">Orders</h1>
        <p className="text-gray-400 text-center py-12">Loading orders...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl md:text-3xl text-gray-800 mb-6 md:mb-8">Orders</h1>

      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="border border-gray-200 p-4 md:p-6 flex flex-col gap-4"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">
              <Link
                href={`/admin/orders/${order._id}`}
                className="group flex flex-col gap-1"
              >
                <p className="text-base md:text-lg text-gray-800 group-hover:underline">
                  {order.firstName} {order.lastName}
                </p>
                <p className="text-sm text-gray-400">
                  <span className="uppercase text-xs text-gray-300 mr-2">Phone:</span>
                  {order.customerPhone}
                </p>
                <p className="text-sm text-gray-400">
                  <span className="uppercase text-xs text-gray-300 mr-2">Address:</span>
                  {order.shippingAddress}
                </p>
              </Link>

              <div className="flex md:flex-col md:items-end flex-row items-center justify-between gap-2">
                <p className="text-lg md:text-xl text-gray-800">
                  L.E {order.totalPrice.toLocaleString()}
                </p>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  className={`text-xs uppercase tracking-widest px-3 py-1 rounded cursor-pointer ${statusColors[order.status]}`}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 flex flex-col gap-2">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between text-sm text-gray-500"
                >
                  <span className="truncate max-w-[60%]">
                    {item.name} × {item.quantity}
                  </span>
                  <span>L.E {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {orders.length === 0 && (
          <p className="text-gray-400 text-center py-12">No orders yet.</p>
        )}
      </div>
    </div>
  );
}