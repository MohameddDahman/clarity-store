import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getSettings = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("settings").first();
  },
});

export const updateShippingPrice = mutation({
  args: { shippingPrice: v.number() },
  handler: async (ctx, args) => {
    const settings = await ctx.db.query("settings").first();
    if (settings) {
      await ctx.db.patch(settings._id, { shippingPrice: args.shippingPrice });
    } else {
      await ctx.db.insert("settings", { shippingPrice: args.shippingPrice });
    }
  },
});