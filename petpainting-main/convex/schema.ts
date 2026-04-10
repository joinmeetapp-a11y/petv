import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,

  // ─── Users (app-level, linked to auth identity) ───
  users: defineTable({
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    emailVerificationTime: v.optional(v.number()),
    image: v.optional(v.string()),
    isAnonymous: v.optional(v.boolean()),
    // Subscription / plan
    plan: v.optional(v.union(v.literal("free"), v.literal("pro"), v.literal("bundle"))),
    paddleSubscriptionId: v.optional(v.string()),
    paddleCustomerId: v.optional(v.string()),
    subscriptionStatus: v.optional(v.string()), // "active", "cancelled", "past_due"
    // Usage tracking
    generationsThisMonth: v.optional(v.number()),
    monthResetAt: v.optional(v.number()),
    downloadsThisMonth: v.optional(v.number()),
  })
    .index("email", ["email"]),

  // ─── Generations (track each portrait generation per user) ───
  generations: defineTable({
    userId: v.id("users"),
    petName: v.string(),
    style: v.string(), // "watercolor", "royal_watercolor", "oil"
    imageBase64: v.optional(v.string()), // low-res/watermarked for free
    fullImageStorageId: v.optional(v.string()), // Convex file storage for hi-res
    status: v.string(), // "pending", "complete", "failed"
    createdAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_and_createdAt", ["userId", "createdAt"]),

  // ─── Upsell Purchases ───
  upsellPurchases: defineTable({
    userId: v.id("users"),
    generationId: v.optional(v.id("generations")),
    upsellType: v.string(), // "social_sizes", "royal_portrait", "print_hd", "full_bundle"
    paddleTransactionId: v.optional(v.string()),
    status: v.string(), // "pending", "paid"
    createdAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_and_generationId", ["userId", "generationId"]),

  // Products/Gallery Items
  products: defineTable({
    name: v.string(),
    url: v.string(), // base64 or image URL
    altText: v.optional(v.string()),
    style: v.string(),
    animal: v.string(),
    slug: v.optional(v.string()),
    price: v.optional(v.string()),
    metaTitle: v.optional(v.string()), // SEO meta title
    metaDescription: v.optional(v.string()),
    description: v.optional(v.string()), // Full product description (300-400 words)
    reviewsEnabled: v.optional(v.boolean()), // Allow customers to leave reviews
  })
    .index("by_slug", ["slug"]),

  // Product Reviews
  reviews: defineTable({
    productId: v.id("products"),
    name: v.string(),
    email: v.optional(v.string()),
    rating: v.number(), // 1-5
    text: v.string(),
    photoUrl: v.optional(v.string()), // Photo review image URL
    verified: v.boolean(), // Verified purchase
    isApproved: v.boolean(), // Admin approval status
    isAdminCreated: v.optional(v.boolean()), // Manually created by admin
    helpfulCount: v.optional(v.number()),
  })
    .index("by_product", ["productId"])
    .index("by_approved", ["isApproved"]),

  // Bundles
  bundles: defineTable({
    title: v.string(),
    description: v.string(),
    price: v.string(),
    items: v.array(v.string()), // array of product IDs
  }),

  // Bundle Reviews
  bundleReviews: defineTable({
    bundleId: v.id("bundles"),
    name: v.string(),
    email: v.optional(v.string()),
    rating: v.number(), // 1-5
    text: v.string(),
    photoUrl: v.optional(v.string()), // Photo review image URL
    verified: v.boolean(), // Verified purchase
    isApproved: v.boolean(), // Admin approval status
    isAdminCreated: v.optional(v.boolean()), // Manually created by admin
    helpfulCount: v.optional(v.number()),
  })
    .index("by_bundle", ["bundleId"])
    .index("by_approved", ["isApproved"]),

  // Blog Posts
  posts: defineTable({
    title: v.string(),
    slug: v.string(),
    content: v.string(), // JSON stringified content blocks
    status: v.string(), // "draft" or "published"
    featuredImageUrl: v.string(),
    featuredImageAlt: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"]),
});
