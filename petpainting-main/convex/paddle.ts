import { action } from "./_generated/server";
import { internal } from "./_generated/api";
import { v } from "convex/values";

// Paddle Live API Configuration
const PADDLE_API_URL = "https://api.paddle.com";
const PADDLE_API_KEY = process.env.PADDLE_API_KEY!;

// Paddle Price IDs for each product type
const PRICE_IDS = {
  // $13 Single Portrait
  single: "pri_01kgdd58rhesgtk5cg8hcznykd",
  // $19 Custom Pet Portrait (fresh generation)
  fresh: "pri_01kgdd714d5y6v97m3qhymfhmm",
  // $29 Pet Bundle Portrait
  bundle: "pri_01kgdd8g7rt0fyd7ht6svks6y3"
};

// Product IDs for reference
const PRODUCT_IDS = {
  // $13 Single Portrait
  single: "pro_01kgdd2730zat6fw9yyqkp73as",
  // $19 Custom Pet Portrait
  fresh: "pro_01kgdd2s4hbzm80ge75ykc4gq9",
  // $29 Pet Bundle Portrait
  bundle: "pro_01kgdd39dawwdkpnx7vxd655k5"
};

// Subscription Price IDs (monthly recurring)
const SUBSCRIPTION_PRICE_IDS = {
  pro: "pri_01knn0j6rt2mq1qqcnjvbxwnhh",        // $19/mo Pro Plan
  bundle: "pri_01knn0ktapbs0e9vg4r2ejdeps",      // $29/mo Bundle Plan
};

// Subscription Product IDs
const SUBSCRIPTION_PRODUCT_IDS = {
  pro: "pro_01knn0cphdm7nzfmt69z3kz42d",        // $19/mo Pro Plan
  bundle: "pro_01knn0dps5n92574fvsr62qk3p",      // $29/mo Bundle Plan
};

export const createCheckout = action({
  args: {
    type: v.union(v.literal("single"), v.literal("bundle"), v.literal("fresh")),
    itemId: v.optional(v.string()),
    successUrl: v.string(),
  },
  handler: async (ctx, args) => {
    const priceId = PRICE_IDS[args.type];
    const productId = PRODUCT_IDS[args.type];
    
    console.log(`Creating Paddle checkout: Type=${args.type}, PriceID=${priceId}, ProductID=${productId}`);

    try {
      const requestBody = {
        items: [
          {
            price_id: priceId,
            quantity: 1
          }
        ],
        custom_data: {
          itemId: args.itemId || "fresh-generation",
          purchaseType: args.type,
          originatedFrom: "web-client",
        },
      };

      console.log("Paddle request:", {
        url: `${PADDLE_API_URL}/transactions`,
        price_id: priceId,
        success_url: args.successUrl,
      });

      const response = await fetch(`${PADDLE_API_URL}/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${PADDLE_API_KEY}`,
        },
        body: JSON.stringify(requestBody),
      });

      const text = await response.text().catch(() => "");

      let parsed: any = null;
      try {
        parsed = text ? JSON.parse(text) : null;
      } catch (e) {
        parsed = text;
      }

      if (!response.ok) {
        console.error("Paddle API returned non-OK status", {
          status: response.status,
          statusText: response.statusText,
          body: parsed,
        });
        
        throw new Error(
          `Paddle API error: ${response.status} ${response.statusText} - ${typeof parsed === "string" ? parsed : JSON.stringify(parsed)}`
        );
      }

      const data = parsed;
      console.log("Paddle Transaction created successfully:", data);
      
      // Return transaction ID - the checkout will be opened client-side using Paddle.js
      return {
        transactionId: data?.data?.id ?? "",
        priceId: priceId,
        productId: productId,
        successUrl: args.successUrl
      };
    } catch (err: any) {
      console.error("Error creating Paddle transaction:", err?.message ?? err);
      throw err;
    }
  },
});

// Get checkout settings to pass to frontend
export const getCheckoutSettings = action({
  args: {},
  handler: async () => {
    return {
      clientToken: "live_712615cfd68853b4b0cfcb17dde",
      environment: "production",
      priceIds: PRICE_IDS,
      productIds: PRODUCT_IDS,
      subscriptionPriceIds: SUBSCRIPTION_PRICE_IDS,
      subscriptionProductIds: SUBSCRIPTION_PRODUCT_IDS,
    };
  },
});

// Cancel subscription via Paddle API, then downgrade user to free
export const cancelSubscription = action({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const email = identity.email ?? "";

    // Look up the user to get their paddle subscription ID
    const user = await ctx.runQuery(internal.userFunctions.getUserByEmail, { email });
    if (!user) throw new Error("User not found");
    if (!user.paddleSubscriptionId) throw new Error("No active subscription found");

    // Cancel on Paddle — effective at end of billing period
    const response = await fetch(
      `${PADDLE_API_URL}/subscriptions/${user.paddleSubscriptionId}/cancel`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${PADDLE_API_KEY}`,
        },
        body: JSON.stringify({ effective_from: "next_billing_period" }),
      }
    );

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error("Paddle cancel error:", response.status, body);
      throw new Error("Failed to cancel subscription. Please try again.");
    }

    // Update user record to reflect cancellation
    await ctx.runMutation(internal.userFunctions.updatePlan, {
      email,
      plan: "free",
      subscriptionStatus: "cancelled",
    });

    return { success: true };
  },
});
