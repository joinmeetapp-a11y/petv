import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get all approved reviews for a product
export const getByProduct = query({
  args: {
    productId: v.id("products"),
  },
  handler: async (ctx, args) => {
    const reviews = await ctx.db
      .query("reviews")
      .withIndex("by_product", (q) => q.eq("productId", args.productId))
      .collect();
    
    // Only return approved reviews
    return reviews.filter(r => r.isApproved);
  },
});

// Get all reviews (admin view)
export const getAll = query({
  args: {},
  handler: async (ctx) => {
    // Return reviews directly — the admin page already loads products
    // separately via api.products.get and can join client-side.
    // Avoids fetching full product docs (which may contain large base64 images)
    // that would exceed the 16MB read limit.
    return await ctx.db.query("reviews").order("desc").take(200);
  },
});

// Get reviews by product for admin (includes unapproved)
export const getByProductAdmin = query({
  args: {
    productId: v.id("products"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("reviews")
      .withIndex("by_product", (q) => q.eq("productId", args.productId))
      .collect();
  },
});

// Submit a new review (customer)
export const submit = mutation({
  args: {
    productId: v.id("products"),
    name: v.string(),
    email: v.optional(v.string()),
    rating: v.number(),
    text: v.string(),
    photoUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Verify the product exists and has reviews enabled
    const product = await ctx.db.get(args.productId);
    if (!product) {
      throw new Error("Product not found");
    }
    if (product.reviewsEnabled === false) {
      throw new Error("Reviews are disabled for this product");
    }
    
    // Customer reviews need approval
    const id = await ctx.db.insert("reviews", {
      productId: args.productId,
      name: args.name,
      email: args.email,
      rating: Math.min(5, Math.max(1, args.rating)),
      text: args.text,
      photoUrl: args.photoUrl,
      verified: false, // Customer reviews are not verified by default
      isApproved: false, // Needs admin approval
      isAdminCreated: false,
      helpfulCount: 0,
    });
    
    return id;
  },
});

// Create a review (admin)
export const create = mutation({
  args: {
    productId: v.id("products"),
    name: v.string(),
    rating: v.number(),
    text: v.string(),
    verified: v.boolean(),
    photoUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("reviews", {
      productId: args.productId,
      name: args.name,
      rating: Math.min(5, Math.max(1, args.rating)),
      text: args.text,
      photoUrl: args.photoUrl,
      verified: args.verified,
      isApproved: true, // Admin-created reviews are auto-approved
      isAdminCreated: true,
      helpfulCount: Math.floor(Math.random() * 15) + 1,
    });
    
    return id;
  },
});

// Approve a review (admin)
export const approve = mutation({
  args: {
    id: v.id("reviews"),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { isApproved: true });
  },
});

// Reject/unapprove a review (admin)
export const reject = mutation({
  args: {
    id: v.id("reviews"),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { isApproved: false });
  },
});

// Delete a review (admin)
export const remove = mutation({
  args: {
    id: v.id("reviews"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// Update a review (admin)
export const update = mutation({
  args: {
    id: v.id("reviews"),
    name: v.optional(v.string()),
    rating: v.optional(v.number()),
    text: v.optional(v.string()),
    verified: v.optional(v.boolean()),
    isApproved: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    const cleanUpdates: any = {};
    
    if (updates.name !== undefined) cleanUpdates.name = updates.name;
    if (updates.rating !== undefined) cleanUpdates.rating = Math.min(5, Math.max(1, updates.rating));
    if (updates.text !== undefined) cleanUpdates.text = updates.text;
    if (updates.verified !== undefined) cleanUpdates.verified = updates.verified;
    if (updates.isApproved !== undefined) cleanUpdates.isApproved = updates.isApproved;
    
    await ctx.db.patch(id, cleanUpdates);
  },
});

// Increment helpful count
export const markHelpful = mutation({
  args: {
    id: v.id("reviews"),
  },
  handler: async (ctx, args) => {
    const review = await ctx.db.get(args.id);
    if (review) {
      await ctx.db.patch(args.id, {
        helpfulCount: (review.helpfulCount || 0) + 1,
      });
    }
  },
});

// Get review stats for a product
export const getStats = query({
  args: {
    productId: v.id("products"),
  },
  handler: async (ctx, args) => {
    const reviews = await ctx.db
      .query("reviews")
      .withIndex("by_product", (q) => q.eq("productId", args.productId))
      .collect();
    
    const approvedReviews = reviews.filter(r => r.isApproved);
    
    if (approvedReviews.length === 0) {
      return {
        count: 0,
        average: 0,
        distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      };
    }
    
    const total = approvedReviews.reduce((sum, r) => sum + r.rating, 0);
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    approvedReviews.forEach(r => {
      distribution[r.rating as keyof typeof distribution]++;
    });
    
    return {
      count: approvedReviews.length,
      average: Math.round((total / approvedReviews.length) * 10) / 10,
      distribution,
    };
  },
});

// ==================== BUNDLE REVIEWS ====================

// Get all approved reviews for a bundle
export const getByBundle = query({
  args: {
    bundleId: v.id("bundles"),
  },
  handler: async (ctx, args) => {
    const reviews = await ctx.db
      .query("bundleReviews")
      .withIndex("by_bundle", (q) => q.eq("bundleId", args.bundleId))
      .collect();
    
    // Only return approved reviews
    return reviews.filter(r => r.isApproved);
  },
});

// Get all bundle reviews (admin view)
export const getAllBundleReviews = query({
  args: {},
  handler: async (ctx) => {
    // Return reviews directly — the admin page already loads bundles
    // separately via api.bundles.get and can join client-side.
    return await ctx.db.query("bundleReviews").order("desc").take(200);
  },
});

// Create a bundle review (admin)
export const createBundleReview = mutation({
  args: {
    bundleId: v.id("bundles"),
    name: v.string(),
    rating: v.number(),
    text: v.string(),
    verified: v.boolean(),
    photoUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("bundleReviews", {
      bundleId: args.bundleId,
      name: args.name,
      rating: Math.min(5, Math.max(1, args.rating)),
      text: args.text,
      photoUrl: args.photoUrl,
      verified: args.verified,
      isApproved: true, // Admin-created reviews are auto-approved
      isAdminCreated: true,
      helpfulCount: Math.floor(Math.random() * 15) + 1,
    });
    
    return id;
  },
});

// Submit a bundle review (customer)
export const submitBundleReview = mutation({
  args: {
    bundleId: v.id("bundles"),
    name: v.string(),
    email: v.optional(v.string()),
    rating: v.number(),
    text: v.string(),
    photoUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Verify the bundle exists
    const bundle = await ctx.db.get(args.bundleId);
    if (!bundle) {
      throw new Error("Bundle not found");
    }
    
    // Customer reviews need approval
    const id = await ctx.db.insert("bundleReviews", {
      bundleId: args.bundleId,
      name: args.name,
      email: args.email,
      rating: Math.min(5, Math.max(1, args.rating)),
      text: args.text,
      photoUrl: args.photoUrl,
      verified: false, // Customer reviews are not verified by default
      isApproved: false, // Needs admin approval
      isAdminCreated: false,
      helpfulCount: 0,
    });
    
    return id;
  },
});

// Delete a bundle review (admin)
export const removeBundleReview = mutation({
  args: {
    id: v.id("bundleReviews"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// Get bundle review stats
export const getBundleStats = query({
  args: {
    bundleId: v.id("bundles"),
  },
  handler: async (ctx, args) => {
    const reviews = await ctx.db
      .query("bundleReviews")
      .withIndex("by_bundle", (q) => q.eq("bundleId", args.bundleId))
      .collect();
    
    const approvedReviews = reviews.filter(r => r.isApproved);
    
    if (approvedReviews.length === 0) {
      return {
        count: 0,
        average: 0,
        distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      };
    }
    
    const total = approvedReviews.reduce((sum, r) => sum + r.rating, 0);
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    approvedReviews.forEach(r => {
      distribution[r.rating as keyof typeof distribution]++;
    });
    
    return {
      count: approvedReviews.length,
      average: Math.round((total / approvedReviews.length) * 10) / 10,
      distribution,
    };
  },
});
