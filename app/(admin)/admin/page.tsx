"use client";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import Link from "next/link";

export default function AdminDashboard() {
  const products = useQuery(api.products.getProducts);
  const orders = useQuery(api.orders.getOrders);

  const pendingOrders = orders?.filter((o) => o.status === "pending").length ?? 0;
  const shippedOrders = orders?.filter((o) => o.status === "shipped").length ?? 0;
  const deliveredOrders = orders?.filter((o) => o.status === "delivered").length ?? 0;
  const totalRevenue = orders?.reduce((sum, o) => sum + o.totalPrice, 0) ?? 0;

  return (
    <div>
      <h1 className="text-3xl text-gray-800 mb-8">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
        <div className="bg-gray-50 p-6 flex flex-col gap-2">
          <p className="text-xs uppercase tracking-widest text-gray-400">Products</p>
          <p className="text-3xl text-gray-800">{products?.length ?? 0}</p>
        </div>
        <div className="bg-gray-50 p-6 flex flex-col gap-2">
          <p className="text-xs uppercase tracking-widest text-gray-400">Total Orders</p>
          <p className="text-3xl text-gray-800">{orders?.length ?? 0}</p>
        </div>
        <div className="bg-gray-50 p-6 flex flex-col gap-2">
          <p className="text-xs uppercase tracking-widest text-gray-400">Pending Orders</p>
          <p className="text-3xl text-yellow-600">{pendingOrders}</p>
        </div>
        <div className="bg-gray-50 p-6 flex flex-col gap-2">
          <p className="text-xs uppercase tracking-widest text-gray-400">Total Revenue</p>
          <p className="text-3xl text-gray-800">L.E {totalRevenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Order Status Breakdown */}
      <div className="mb-12">
        <h2 className="text-xl text-gray-700 mb-4">Order Status</h2>
        <div className="flex flex-col gap-2">
          {[
            { label: "Pending", count: pendingOrders, color: "bg-yellow-400" },
            { label: "Shipped", count: shippedOrders, color: "bg-purple-400" },
            { label: "Delivered", count: deliveredOrders, color: "bg-green-400" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <p className="text-xs uppercase tracking-widest text-gray-400 w-20">
                {item.label}
              </p>
              <div className="flex-1 bg-gray-100 h-2 rounded-full">
                <div
                  className={`${item.color} h-2 rounded-full transition-all duration-500`}
                  style={{
                    width: orders?.length
                      ? `${(item.count / orders.length) * 100}%`
                      : "0%",
                  }}
                />
              </div>
              <p className="text-sm text-gray-600 w-6">{item.count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="mb-12">
        <h2 className="text-xl text-gray-700 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/admin/products/new"
            className="bg-[#5c4a32] text-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-[#4a3a28] transition-colors"
          >
            + Add Product
          </Link>
          <Link
            href="/admin/orders"
            className="bg-gray-50 text-gray-700 px-6 py-3 text-xs uppercase tracking-widest hover:bg-gray-100 transition-colors"
          >
            View Orders
          </Link>
          <Link
            href="/admin/products"
            className="bg-gray-50 text-gray-700 px-6 py-3 text-xs uppercase tracking-widest hover:bg-gray-100 transition-colors"
          >
            View Products
          </Link>
          <Link
            href="/admin/settings"
            className="bg-gray-50 text-gray-700 px-6 py-3 text-xs uppercase tracking-widest hover:bg-gray-100 transition-colors"
          >
            Settings
          </Link>
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <h2 className="text-xl text-gray-700 mb-4">Recent Orders</h2>
        <div className="flex flex-col gap-3">
          {orders?.slice(0, 5).map((order) => (
            <Link
              key={order._id}
              href={`/admin/orders/${order._id}`}
              className="flex justify-between items-center border border-gray-100 p-4 hover:bg-gray-50 transition-colors"
            >
              <div>
                <p className="text-sm text-gray-800">
                  {order.firstName} {order.lastName}
                </p>
                <p className="text-xs text-gray-400">{order.customerPhone}</p>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-sm text-gray-600">
                  L.E {order.totalPrice.toLocaleString()}
                </p>
                <span
                  className={`text-xs uppercase tracking-widest px-2 py-1 rounded ${
                    order.status === "pending"
                      ? "text-yellow-600 bg-yellow-50"
                      : order.status === "shipped"
                      ? "text-purple-600 bg-purple-50"
                      : order.status === "delivered"
                      ? "text-green-600 bg-green-50"
                      : order.status === "processing"
                      ? "text-blue-600 bg-blue-50"
                      : "text-red-600 bg-red-50"
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </Link>
          ))}
          {orders?.length === 0 && (
            <p className="text-gray-400 text-sm">No orders yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}