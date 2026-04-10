import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const add = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    price: v.string(),
    items: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("bundles", {
      title: args.title,
      description: args.description,
      price: args.price,
      items: args.items,
    });
    return id;
  },
});

export const get = query({
  args: {},
  handler: async (ctx) => {
    const bundles = await ctx.db.query("bundles").order("desc").take(100);
    
    // Collect all unique product IDs across all bundles
    const allProductIds = new Set<string>();
    for (const bundle of bundles) {
      for (const itemId of bundle.items) {
        allProductIds.add(itemId);
      }
    }
    
    // Fetch each unique product once (deduplication)
    const productCache = new Map<string, any>();
    for (const itemId of allProductIds) {
      try {
        const product = await ctx.db.get(itemId as any);
        if (product && 'name' in product && 'url' in product) {
          productCache.set(itemId, product);
        }
      } catch {
        // skip invalid IDs
      }
    }
    
    // Resolve product items for each bundle using the cache
    return bundles.map((bundle) => {
      const resolvedItems = bundle.items
        .map((itemId) => productCache.get(itemId) || null)
        .filter(Boolean);
      return {
        ...bundle,
        id: bundle._id,
        resolvedItems,
      };
    });
  },
});

export const getById = query({
  args: {
    id: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      const doc = await ctx.db.get(args.id as any);
      // Ensure it's actually a bundle by checking for the title field
      if (doc && 'title' in doc && 'items' in doc && 'description' in doc) {
        // Resolve product items for the bundle
        const resolvedItems = await Promise.all(
          (doc.items as string[]).map(async (itemId) => {
            try {
              const product = await ctx.db.get(itemId as any);
              if (product && 'name' in product && 'url' in product) {
                return product;
              }
              return null;
            } catch {
              return null;
            }
          })
        );
        
        return {
          ...doc,
          id: doc._id,
          resolvedItems: resolvedItems.filter(Boolean),
        };
      }
      return null;
    } catch {
      return null;
    }
  },
});

export const remove = mutation({
  args: {
    id: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id as any);
  },
});

export const update = mutation({
  args: {
    id: v.string(),
    updates: v.object({
      title: v.optional(v.string()),
      description: v.optional(v.string()),
      price: v.optional(v.string()),
      items: v.optional(v.array(v.string())),
    }),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id as any, args.updates);
  },
});
