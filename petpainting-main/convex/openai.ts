import { action } from "./_generated/server";
import { v } from "convex/values";

export const transformImage = action({
  args: {
    imageData: v.string(), // base64 or data URL
    petName: v.optional(v.string()),
    style: v.optional(v.string()), // "watercolor" | "royal_watercolor" | "oil"
  },

  handler: async (_, args) => {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not set");
    }

    if (!args.imageData || typeof args.imageData !== "string") {
      throw new Error("Invalid imageData: must be a string");
    }

    /* ----------------------------------------
       Normalize image input
    ---------------------------------------- */
    const imageUrl = args.imageData.startsWith("data:")
      ? args.imageData
      : `data:image/png;base64,${args.imageData}`;

    const petNameText = args.petName ? ` named ${args.petName}` : "";

    try {
      /* ========================================
         STEP 1 — Vision analysis (face description)
      ======================================== */
      // Add timeout protection
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000); // 60 second timeout

      const visionRes = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "gpt-4.1",
          input: [
            {
              role: "user",
              content: [
                {
                  type: "input_text",
                  text: `
Analyze ONLY the pet’s FACE${petNameText}.
Describe facial features for an artist:
- pet type
- fur color & texture
- eye shape & expression
- ear shape & position
- nose & markings
- personality conveyed by the face
`,
                },
                {
                  type: "input_image",
                  image_url: imageUrl,
                },
              ],
            },
          ],
          max_output_tokens: 350,
        }),
      });

      if (!visionRes.ok) {
        throw new Error(await visionRes.text());
      }

      const visionData = await visionRes.json();
      const petDescription =
        visionData.output_text ||
        visionData.output?.[0]?.content?.[0]?.text;

      if (!petDescription) {
        throw new Error("No description returned from vision model");
      }

      /* ========================================
         STEP 2 — Style-specific generation (transparent)
      ======================================== */
      const style = args.style || "watercolor";

      const stylePrompts: Record<string, string> = {
        watercolor: `Create a professional, gallery-quality watercolor portrait of ONLY the pet’s FACE.

STRICT REQUIREMENTS:
- Head and face ONLY (no body, no chest, no paws)
- Face centered and forward-facing
- Background MUST be fully transparent (alpha channel)
- No white, no color, no texture behind subject
- Clean, crisp edges where face meets transparency
- Crop tightly around head and ears

STYLE:
- Authentic watercolor medium
- Soft pigment bleeding
- Fine fur detail around eyes and nose
- Natural brush texture
- Museum-quality pet portrait

PET FACE DESCRIPTION:
${petDescription}`,
        royal_watercolor: `Create a professional, gallery-quality ROYAL ARISTOCRATIC WATERCOLOR portrait of the pet.

STRICT REQUIREMENTS:
- Dress the pet in elegant royal attire (e.g. noble uniform, crown, vintage clothing)
- Maintain realism in the pet’s face
- Background MUST be fully transparent (alpha channel)
- No white, no color, no texture behind subject
- Clean, crisp edges where subject meets transparency

STYLE:
- Rich, regal color palette (deep reds, gold accents, dark greens)
- Painted in a refined watercolor style with soft blending
- Classic portrait composition (like historical nobility paintings)
- Add subtle vintage canvas or paper texture feel
- The result should feel luxurious, humorous, and majestic

PET FACE DESCRIPTION:
${petDescription}`,
        oil: `Create a professional, gallery-quality CLASSICAL OIL PAINTING portrait of ONLY the pet’s FACE.

STRICT REQUIREMENTS:
- Head and face ONLY (no body, no chest, no paws)
- Face centered and forward-facing
- Background MUST be fully transparent (alpha channel)
- No white, no color, no texture behind subject
- Clean, crisp edges where face meets transparency
- Crop tightly around head and ears

STYLE:
- Rich, textured brush strokes
- Deep contrast and dramatic lighting (Rembrandt-style)
- Highly detailed fur with visible paint texture
- Warm tones, museum-quality finish
- Slight vignette for focus
- Make it look like a timeless fine art oil portrait displayed in a gallery

PET FACE DESCRIPTION:
${petDescription}`,
      };

      const imagePrompt = stylePrompts[style] || stylePrompts.watercolor;

      clearTimeout(timeoutId);

      const imageController = new AbortController();
      const imageTimeoutId = setTimeout(() => imageController.abort(), 90000);

      const imageRes = await fetch(
        "https://api.openai.com/v1/images/generations",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          signal: imageController.signal,
          body: JSON.stringify({
            model: "gpt-image-1",
            prompt: imagePrompt,
            size: "1024x1536",
          }),
        }
      );

      if (!imageRes.ok) {
        throw new Error(await imageRes.text());
      }

      const result = await imageRes.json();
      const imageData = result?.data?.[0];

      if (!imageData) {
        console.error("OpenAI returned no image data:", result);
        throw new Error("Invalid response from AI service");
      }

      const base64 =
        imageData.b64_json ??
        (imageData.url ? null : null);

      if (!base64) {
        console.error("OpenAI image missing base64:", imageData);
        throw new Error("Invalid response from AI service");
      }

      /* ========================================
         SUCCESS
      ======================================== */
      clearTimeout(imageTimeoutId);

      return {
        imageBase64: `data:image/png;base64,${base64}`,
      };
    } catch (err: any) {
      console.error("OpenAI transform error:", err);
      
      // Handle specific error types
      if (err.name === 'AbortError') {
        throw new Error("Request timed out - please try again with a smaller image");
      }
      
      throw new Error(`Failed to transform image: ${err.message}`);
    }
  },
});
