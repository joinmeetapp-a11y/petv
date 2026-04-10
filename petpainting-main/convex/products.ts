import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const add = mutation({
  args: {
    name: v.string(),
    url: v.string(),
    altText: v.optional(v.string()),
    style: v.string(),
    animal: v.string(),
    slug: v.optional(v.string()),
    price: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
    description: v.optional(v.string()),
    reviewsEnabled: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    // Auto-generate metaTitle as "Product Name | Pet Painting Store"
    const metaTitle = args.metaTitle || `${args.name} | Pet Painting Store`;
    
    const id = await ctx.db.insert("products", {
      name: args.name,
      url: args.url,
      altText: args.altText,
      style: args.style,
      animal: args.animal,
      slug: args.slug,
      price: args.price,
      metaTitle: metaTitle,
      metaDescription: args.metaDescription,
      description: args.description,
      reviewsEnabled: args.reviewsEnabled ?? true, // Default to enabled
    });
    return id;
  },
});

export const get = query({
  args: {},
  handler: async (ctx) => {
    const products = await ctx.db.query("products").order("desc").take(500);
    return products.map(p => ({
      ...p,
      id: p._id,
    }));
  },
});

// Lightweight query for gallery display — returns only the fields needed
// for rendering cards, omitting heavy fields like description and metaDescription.
// Lightweight listing query — no image data, fast metadata only
export const listForGallery = query({
  args: {},
  handler: async (ctx) => {
    const products = await ctx.db.query("products").order("desc").take(500);
    return products.map(p => ({
      id: p._id,
      name: p.name,
      style: p.style,
      animal: p.animal,
      slug: p.slug,
      altText: p.altText,
      price: p.price,
    }));
  },
});

// Fetch a single product image by ID
export const getImage = query({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    const p = await ctx.db.get(args.id);
    return p ? p.url : null;
  },
});

export const getForGallery = query({
  args: {},
  handler: async (ctx) => {
    const products = await ctx.db.query("products").order("desc").take(500);
    return products.map(p => ({
      id: p._id,
      name: p.name,
      url: p.url,
      style: p.style,
      animal: p.animal,
      slug: p.slug,
      altText: p.altText,
      price: p.price,
    }));
  },
});

export const getProduct = query({
  args: {
    idOrSlug: v.string(),
  },
  handler: async (ctx, args) => {
    // Try to find by slug first
    const bySlug = await ctx.db
      .query("products")
      .withIndex("by_slug", (q) => q.eq("slug", args.idOrSlug))
      .first();

    if (bySlug) return bySlug;

    // Try to find by ID - but validate it's actually a product
    try {
      const doc = await ctx.db.get(args.idOrSlug as any);
      // Ensure it's actually a product by checking for the name field
      if (doc && 'name' in doc && 'url' in doc && 'style' in doc && 'animal' in doc) {
        return doc as any;
      }
      return null;
    } catch {
      return null;
    }
  },
});

export const update = mutation({
  args: {
    id: v.string(),
    updates: v.object({
      name: v.optional(v.string()),
      url: v.optional(v.string()),
      altText: v.optional(v.string()),
      style: v.optional(v.string()),
      animal: v.optional(v.string()),
      slug: v.optional(v.string()),
      price: v.optional(v.string()),
      metaTitle: v.optional(v.string()),
      metaDescription: v.optional(v.string()),
      description: v.optional(v.string()),
      reviewsEnabled: v.optional(v.boolean()),
    }),
  },
  handler: async (ctx, args) => {
    // If name is being updated and metaTitle is not provided, auto-generate metaTitle
    const updates = { ...args.updates };
    if (updates.name && !updates.metaTitle) {
      updates.metaTitle = `${updates.name} | Pet Painting Store`;
    }
    await ctx.db.patch(args.id as any, updates);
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
