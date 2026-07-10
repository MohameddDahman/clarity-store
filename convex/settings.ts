import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getSettings = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("settings").first();
  },
});

export const updateShippingRates = mutation({
  args: {
    shippingRates: v.array(
      v.object({
        governorate: v.string(),
        price: v.number(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const settings = await ctx.db.query("settings").first();
    if (settings) {
      await ctx.db.patch(settings._id, { shippingRates: args.shippingRates });
    } else {
      await ctx.db.insert("settings", { shippingRates: args.shippingRates });
    }
  },
});