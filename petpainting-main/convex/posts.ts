import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {
    status: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (args.status) {
      return await ctx.db
        .query("posts")
        .withIndex("by_status", (q) => q.eq("status", args.status!))
        .collect();
    }
    return await ctx.db.query("posts").collect();
  },
});

export const getBySlug = query({
  args: {
    slug: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("posts")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    slug: v.optional(v.string()),
    content: v.string(),
    status: v.string(),
    featuredImageUrl: v.string(),
    featuredImageAlt: v.string(),
  },
  handler: async (ctx, args) => {
    const slug = args.slug || args.title.toLowerCase().replace(/\s+/g, "-");
    const id = await ctx.db.insert("posts", {
      title: args.title,
      slug: slug,
      content: args.content,
      status: args.status,
      featuredImageUrl: args.featuredImageUrl,
      featuredImageAlt: args.featuredImageAlt,
    });
    return id;
  },
});

export const update = mutation({
  args: {
    id: v.string(),
    updates: v.object({
      title: v.optional(v.string()),
      slug: v.optional(v.string()),
      content: v.optional(v.string()),
      status: v.optional(v.string()),
      featuredImageUrl: v.optional(v.string()),
      featuredImageAlt: v.optional(v.string()),
    }),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id as any, args.updates);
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
