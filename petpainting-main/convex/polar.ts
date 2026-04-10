import { action } from "./_generated/server";
import { v } from "convex/values";

const POLAR_API_URL = "https://sandbox-api.polar.sh/v1/checkouts";

// TODO: REPLACE THESE IDs WITH YOUR REAL POLAR PRODUCT IDs
// You can find these in your Polar Dashboard -> Products -> (Select Product) -> Copy ID
const PRODUCT_IDS = {
  single: "342128a1-70c5-4296-9f24-bfb6f08fe2f2",
  bundle: "bae21d6d-e315-4aaa-89c3-bc71d3cde8d8",
  fresh: "7ec7611c-df58-467f-8d1b-e82258954d7d"
};

export const createCheckout = action({
  args: {
    type: v.union(v.literal("single"), v.literal("bundle"), v.literal("fresh")),
    itemId: v.optional(v.string()),
    successUrl: v.string(),
  },
  handler: async (ctx, args) => {
    const accessToken = process.env.POLAR_SANDBOX_ACCESS_TOKEN || process.env.POLAR_ACCESS_TOKEN;
    if (!accessToken) {
      console.error("POLAR_SANDBOX_ACCESS_TOKEN (or POLAR_ACCESS_TOKEN) is not set.");
      throw new Error("POLAR_ACCESS_TOKEN is not set");
    }

    const productId = PRODUCT_IDS[args.type];
    console.log(`Creating checkout: Type=${args.type}, ProductID=${productId}, API=${POLAR_API_URL}`);

    try {
      const requestBody = {
        product_id: productId,
        success_url: args.successUrl,
        metadata: {
          itemId: args.itemId || "fresh-generation",
          purchaseType: args.type,
          originatedFrom: "web-client",
        },
      };

      console.log("Polar request:", {
        url: POLAR_API_URL,
        product_id: productId,
        success_url: args.successUrl,
      });

      const response = await fetch(POLAR_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`,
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
        console.error("Polar API returned non-OK status", {
          status: response.status,
          statusText: response.statusText,
          body: parsed,
        });
        
        // Better error message for common issues
        if (response.status === 422 || response.status === 404) {
             console.error("Product mismatch. Attempting to list available products...");
             // Try to list products to help debug
             try {
                const listResp = await fetch("https://sandbox-api.polar.sh/v1/products", {
                    headers: { "Authorization": `Bearer ${accessToken}` }
                });
                const listData = await listResp.json();
                console.log("AVAILABLE PRODUCTS:", JSON.stringify(listData, null, 2));
             } catch(e) { 
                 console.error("Failed to list products during debug", e); 
             }
             
           throw new Error(`Configuration Error: Product ID '${productId}' not found in Sandbox. Check Convex logs for list of available products.`);
        }

        throw new Error(
          `Polar API error: ${response.status} ${response.statusText} - ${typeof parsed === "string" ? parsed : JSON.stringify(parsed)}`
        );
      }

      const data = parsed;
      console.log("Polar Checkout created successfully:", data?.url ?? data);
      return data?.url ?? "";
    } catch (err: any) {
      console.error("Error creating Polar checkout:", err?.message ?? err);
      throw err;
    }
  },
});
