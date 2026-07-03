import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getProducts = query({
  args: {},
  handler: async (ctx) => {
    const products = await ctx.db.query("products").collect();
      
    return Promise.all(
      products.map(async (product) => ({
        ...product,
        imageUrl: product.imageUrl.startsWith("http")
          ? product.imageUrl
          : (await ctx.storage.getUrl(product.imageUrl)) ?? "",
      }))
    );
  },
});

export const getProduct = query({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.id);
    
    if (!product) return null;
    const resolvedUrl = product.imageUrl.startsWith("http")
      ? product.imageUrl
      : (await ctx.storage.getUrl(product.imageUrl)) ?? "";
    return { ...product, imageUrl: resolvedUrl };
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const createProduct = mutation({
  args: {
    name: v.string(),
    subtitle: v.string(),
    price: v.number(),
    imageUrl: v.string(), // will store storageId here
    category: v.string(),
    stock: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("products", args);
  },
});

export const updateProduct = mutation({
  args: {
    id: v.id("products"),
    name: v.string(),
    subtitle: v.string(),
    price: v.number(),
    imageUrl: v.string(),
    category: v.string(),
    stock: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    await ctx.db.patch(id, rest);
  },
});

export const deleteProduct = mutation({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});