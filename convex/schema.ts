import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  products: defineTable({
    name: v.string(),
    subtitle: v.string(),
    price: v.number(),
    imageUrl: v.string(),
    category: v.string(),
    stock: v.optional(v.number()),
  }),

  orders: defineTable({
    items: v.array(
      v.object({
        productId: v.id("products"),
        name: v.string(),
        price: v.number(),
        quantity: v.number(),
        imageUrl: v.string(),
      })
    ),
    totalPrice: v.number(),
    firstName: v.string(),
    lastName: v.string(),
    customerPhone: v.string(),
    shippingAddress: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("processing"),
      v.literal("shipped"),
      v.literal("delivered"),
      v.literal("cancelled")
    ),
  }),

settings: defineTable({
  shippingRates: v.array(
    v.object({
      governorate: v.string(),
      price: v.number(),
    })
  ),
}),
});