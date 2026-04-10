import { query, mutation, internalMutation, internalQuery } from "./_generated/server";
import { v } from "convex/values";

// Get the current user's profile (plan, usage, etc.)
export const me = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email ?? ""))
      .unique();

    return user;
  },
});

// Ensure a user document exists for the authenticated identity
export const ensureUser = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const email = identity.email ?? "";
    const existing = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", email))
      .unique();

    if (existing) return existing._id;

    const userId = await ctx.db.insert("users", {
      name: identity.name ?? "",
      email,
      plan: "free",
      generationsThisMonth: 0,
      downloadsThisMonth: 0,
      monthResetAt: Date.now(),
    });

    return userId;
  },
});

// Get user's plan limits
export const getPlanLimits = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return {
        plan: "free" as const,
        maxGenerations: 1,
        maxDownloads: 1,
        allowedStyles: ["watercolor"],
        watermark: true,
        canAddName: false,
        canAddSignature: false,
        canBulkUpload: false,
        commercialUse: false,
        priorityRendering: false,
        slowerProcessing: true,
      };
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email ?? ""))
      .unique();

    const plan = user?.plan ?? "free";

    const limits = {
      free: {
        plan: "free" as const,
        maxGenerations: 1,
        maxDownloads: 1,
        allowedStyles: ["watercolor"],
        watermark: true,
        canAddName: false,
        canAddSignature: false,
        canBulkUpload: false,
        commercialUse: false,
        priorityRendering: false,
        slowerProcessing: true,
      },
      pro: {
        plan: "pro" as const,
        maxGenerations: 10,
        maxDownloads: 10,
        allowedStyles: ["watercolor", "royal_watercolor", "oil"],
        watermark: false,
        canAddName: true,
        canAddSignature: true,
        canBulkUpload: false,
        commercialUse: false,
        priorityRendering: false,
        slowerProcessing: false,
      },
      bundle: {
        plan: "bundle" as const,
        maxGenerations: 30,
        maxDownloads: 30,
        allowedStyles: ["watercolor", "royal_watercolor", "oil"],
        watermark: false,
        canAddName: true,
        canAddSignature: true,
        canBulkUpload: true,
        commercialUse: false,
        priorityRendering: true,
        slowerProcessing: false,
      },
    };

    return limits[plan] ?? limits.free;
  },
});

// Increment generation count for the current month
export const incrementGeneration = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email ?? ""))
      .unique();

    if (!user) throw new Error("User not found");

    // Reset monthly counter if needed
    const now = Date.now();
    const monthMs = 30 * 24 * 60 * 60 * 1000;
    const resetAt = user.monthResetAt ?? 0;

    if (now - resetAt > monthMs) {
      await ctx.db.patch(user._id, {
        generationsThisMonth: 1,
        downloadsThisMonth: 0,
        monthResetAt: now,
      });
    } else {
      await ctx.db.patch(user._id, {
        generationsThisMonth: (user.generationsThisMonth ?? 0) + 1,
      });
    }
  },
});

// Increment download count
export const incrementDownload = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email ?? ""))
      .unique();

    if (!user) throw new Error("User not found");

    await ctx.db.patch(user._id, {
      downloadsThisMonth: (user.downloadsThisMonth ?? 0) + 1,
    });
  },
});

// Update user's subscription plan (called from webhook or after Paddle success)
export const updatePlan = internalMutation({
  args: {
    email: v.string(),
    plan: v.union(v.literal("free"), v.literal("pro"), v.literal("bundle")),
    paddleSubscriptionId: v.optional(v.string()),
    paddleCustomerId: v.optional(v.string()),
    subscriptionStatus: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", args.email))
      .unique();

    if (!user) throw new Error("User not found");

    await ctx.db.patch(user._id, {
      plan: args.plan,
      paddleSubscriptionId: args.paddleSubscriptionId,
      paddleCustomerId: args.paddleCustomerId,
      subscriptionStatus: args.subscriptionStatus ?? "active",
    });
  },
});

// Internal query to look up a user by email (used by actions)
export const getUserByEmail = internalQuery({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", args.email))
      .unique();
  },
});

// Save a generation record
export const saveGeneration = mutation({
  args: {
    petName: v.string(),
    style: v.string(),
    imageBase64: v.optional(v.string()),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email ?? ""))
      .unique();

    if (!user) throw new Error("User not found");

    return await ctx.db.insert("generations", {
      userId: user._id,
      petName: args.petName,
      style: args.style,
      imageBase64: args.imageBase64,
      status: args.status,
      createdAt: Date.now(),
    });
  },
});

// Get user's recent generations
export const myGenerations = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email ?? ""))
      .unique();

    if (!user) return [];

    return await ctx.db
      .query("generations")
      .withIndex("by_userId_and_createdAt", (q) => q.eq("userId", user._id))
      .order("desc")
      .take(20);
  },
});

// Record an upsell purchase
export const purchaseUpsell = mutation({
  args: {
    generationId: v.optional(v.id("generations")),
    upsellType: v.string(),
    paddleTransactionId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email ?? ""))
      .unique();

    if (!user) throw new Error("User not found");

    return await ctx.db.insert("upsellPurchases", {
      userId: user._id,
      generationId: args.generationId,
      upsellType: args.upsellType,
      paddleTransactionId: args.paddleTransactionId,
      status: args.paddleTransactionId ? "paid" : "pending",
      createdAt: Date.now(),
    });
  },
});

// Get user's upsell purchases
export const myUpsells = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", identity.email ?? ""))
      .unique();

    if (!user) return [];

    return await ctx.db
      .query("upsellPurchases")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .order("desc")
      .take(50);
  },
});
