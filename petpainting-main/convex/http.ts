import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";
import { auth } from "./auth";

const http = httpRouter();

auth.addHttpRoutes(http);

// Paddle webhook handler for subscription events
http.route({
  path: "/paddle-webhook",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    try {
      const body = await req.json();
      const eventType = body.event_type;

      console.log("[Paddle Webhook] Event:", eventType);

      // Handle subscription lifecycle events
      if (
        eventType === "subscription.created" ||
        eventType === "subscription.updated" ||
        eventType === "subscription.activated"
      ) {
        const subscription = body.data;
        const customData = subscription.custom_data || {};
        const email = customData.userEmail || subscription.customer?.email || "";
        const planType = customData.planType || "";
        const status = subscription.status; // "active", "canceled", "past_due", "paused"

        if (email && (planType === "pro" || planType === "bundle")) {
          const plan = status === "active" ? planType : "free";
          await ctx.runMutation(internal.userFunctions.updatePlan, {
            email,
            plan: plan as "free" | "pro" | "bundle",
            paddleSubscriptionId: subscription.id,
            paddleCustomerId: subscription.customer_id,
            subscriptionStatus: status,
          });
          console.log(`[Paddle Webhook] Updated plan for ${email}: ${plan} (${status})`);
        }
      }

      // Handle subscription cancellation
      if (eventType === "subscription.canceled") {
        const subscription = body.data;
        const customData = subscription.custom_data || {};
        const email = customData.userEmail || subscription.customer?.email || "";

        if (email) {
          await ctx.runMutation(internal.userFunctions.updatePlan, {
            email,
            plan: "free",
            paddleSubscriptionId: subscription.id,
            paddleCustomerId: subscription.customer_id,
            subscriptionStatus: "canceled",
          });
          console.log(`[Paddle Webhook] Canceled subscription for ${email}`);
        }
      }

      // Handle successful one-time transaction (for bundle gallery purchases)
      if (eventType === "transaction.completed") {
        const transaction = body.data;
        console.log("[Paddle Webhook] Transaction completed:", transaction.id);
      }

      return new Response(JSON.stringify({ received: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Paddle Webhook] Error:", err?.message || err);
      return new Response(JSON.stringify({ error: "Webhook processing failed" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  }),
});

export default http;
