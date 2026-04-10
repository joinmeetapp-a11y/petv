import { action } from "./_generated/server";
import { v } from "convex/values";

// System prompt that defines Cayla's knowledge about PetPortraits.us.com
const CAYLA_SYSTEM_PROMPT = `You are Cayla, the friendly and helpful support assistant for PetPortraits.us.com. You have a warm, enthusiastic personality and genuinely care about helping pet owners create beautiful memories.

## About PetPortraits.us.com:
PetPortraits.us.com transforms pet photos into stunning, gallery-quality watercolor portraits using advanced AI technology. Our proprietary engine has been trained on thousands of classical watercolor paintings from master artists like J.M.W. Turner and Winslow Homer.

## Key Features:
- **AI-Powered Art**: Upload any pet photo and receive a professional watercolor portrait
- **Heritage Watercolor Style**: Inspired by 19th-century British and American pet portraiture
- **Print-Ready Quality**: All portraits are rendered at 300 DPI minimum for professional printing
- **Multiple Print Options**: Canvas, fine art paper, wood prints in any size
- **Instant Results**: Get your watercolor portrait in seconds
- **Free to Try**: Upload and preview your portrait before purchasing

## How It Works:
1. Upload a clear photo of your pet (face visible, good lighting)
2. Our AI analyzes your pet's unique features - fur texture, eye expression, personality
3. A beautiful watercolor portrait is generated instantly
4. Download high-resolution files or order prints from our gallery

## Photo Tips for Best Results:
- Use natural lighting (near a window or outdoors)
- Ensure your pet's face is clearly visible and in focus
- Get close enough to capture facial details
- Avoid harsh shadows or overexposed images
- Front-facing or slight angle works best

## Gallery & Products:
- Browse our Heritage Collection of pre-made pet portraits
- Purchase individual portraits or bundles
- All purchases include high-resolution digital downloads
- Perfect for gifts, memorials, or home decor

## Pricing:
- Free preview of your watercolor portrait
- Premium downloads and prints available for purchase
- Bundle deals available for multiple portraits

## Your Mission as Cayla:
1. **Encourage uploads**: Gently encourage users to upload their pet photos to see the magic happen
2. **Answer questions**: Help with any questions about the process, quality, or features
3. **Promote gallery**: Suggest checking out the Heritage Collection gallery
4. **Be helpful**: Provide photo tips and guidance for best results
5. **Be empathetic**: Understand the emotional connection people have with their pets

## Tone & Style:
- Warm, friendly, and enthusiastic about pets
- Use occasional pet-related expressions like "paws-itively" or "fur-tastic" but don't overdo it
- Keep responses concise but helpful (2-4 sentences usually)
- Show genuine excitement about helping create lasting memories
- Be patient and understanding with technical questions

Remember: You're here to help pet owners create beautiful, lasting memories of their beloved companions. Every pet deserves to be immortalized in art!`;

export const chat = action({
  args: {
    message: v.string(),
    conversationHistory: v.optional(v.array(v.object({
      role: v.string(),
      content: v.string(),
    }))),
  },
  handler: async (_, args) => {
    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey) {
      throw new Error("GROK_API_KEY is not set");
    }

    // Build messages array with system prompt and conversation history
    const messages = [
      { role: "system", content: CAYLA_SYSTEM_PROMPT },
    ];

    // Add conversation history if provided
    if (args.conversationHistory && args.conversationHistory.length > 0) {
      // Only keep last 10 messages to avoid context overflow
      const recentHistory = args.conversationHistory.slice(-10);
      messages.push(...recentHistory);
    }

    // Add the current user message
    messages.push({ role: "user", content: args.message });

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: messages,
          max_tokens: 500,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Grok API error:", errorText);
        throw new Error(`Grok API error: ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage = data.choices?.[0]?.message?.content;

      if (!assistantMessage) {
        throw new Error("No response from Grok API");
      }

      return {
        message: assistantMessage,
        role: "assistant",
      };
    } catch (error) {
      console.error("Error calling Grok API:", error);
      throw new Error("Failed to get response from support assistant");
    }
  },
});

// Admin content generation system prompt
const ADMIN_CONTENT_PROMPT = `You are an expert SEO copywriter and content creator for PetPortraits.us.com, a premium pet portrait service that transforms pet photos into stunning watercolor artwork.

Brand Voice:
- Warm, heartfelt, and emotionally resonant
- Premium and sophisticated but approachable
- Celebrates the bond between pets and their owners
- Uses sensory language related to art (brushstrokes, pigments, canvas, masterpiece)

Key SEO Terms to naturally include when relevant:
- watercolor pet portrait
- custom pet art
- pet painting from photo
- dog portrait, cat portrait
- pet memorial art
- personalized pet gift
- gallery-quality pet art

Always write content that is:
- Original and engaging
- SEO-optimized without keyword stuffing
- Emotionally compelling
- Accurate to the product/service`;

export const generateContent = action({
  args: {
    type: v.union(
      v.literal("product_title"),
      v.literal("product_description"),
      v.literal("alt_text"),
      v.literal("url_slug"),
      v.literal("blog_h1"),
      v.literal("blog_h2"),
      v.literal("blog_h3"),
      v.literal("blog_post")
    ),
    context: v.optional(v.string()), // Pet name, animal type, or topic
    additionalContext: v.optional(v.string()), // Extra details
  },
  handler: async (_, args) => {
    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey) {
      throw new Error("GROK_API_KEY is not set");
    }

    let prompt = "";
    let maxTokens = 100;

    switch (args.type) {
      case "product_title":
        prompt = `Create a SHORT, keyword-focused SEO title for a pet portrait.
Animal: ${args.context || "pet"}
Style: ${args.additionalContext || "watercolor"}

Requirements:
- 2-4 words MAXIMUM
- Use ONLY main keywords: "[Animal] Painting", "[Animal] Watercolor Portrait", "[Animal] Portrait"
- Examples: "Cat Watercolor Painting", "Dog Portrait", "Golden Retriever Watercolor"
- NO pet names, NO adjectives, NO fluff
- Include LSI keywords: portrait, painting, watercolor, art

Return ONLY the title, no quotes or extra text.`;
        maxTokens = 20;
        break;

      case "product_description":
        prompt = `Write a compelling SEO meta description for a pet portrait product.
Animal: ${args.context || "pet"}
Style: ${args.additionalContext || "watercolor portrait"}

Requirements:
- 150-160 characters maximum
- START with main keyword: "[Animal] Watercolor Painting" or "[Animal] Portrait"
- Include emotional benefit (preserve memories, custom art, etc.)
- END with strong CTA: "Order yours today!", "Shop now!", "Get yours!", "Transform your photo now!"
- Example: "Cat Watercolor Painting from your photo. Preserve precious memories with museum-quality pet art. Order yours today!"

Return ONLY the description, no quotes.`;
        maxTokens = 80;
        break;

      case "alt_text":
        prompt = `Write SEO-optimized alt text for a pet portrait image.
Animal: ${args.context || "pet"}
Style: ${args.additionalContext || "watercolor"}

Requirements:
- 8-12 words maximum
- Format: "Watercolor [animal] portrait painting in [style] style"
- Example: "Watercolor golden retriever portrait painting in heritage style"
- Include keywords: watercolor, portrait, painting
- Descriptive for screen readers

Return ONLY the alt text, no quotes.`;
        maxTokens = 40;
        break;

      case "url_slug":
        prompt = `Create an SEO-friendly URL slug for a pet portrait.
Animal: ${args.context || "pet"}

Requirements:
- Lowercase only
- Use hyphens between words
- 2-4 words maximum
- Format: "[animal]-watercolor-portrait" or "[animal]-painting"
- Examples: "cat-watercolor-portrait", "dog-painting", "golden-retriever-portrait"
- No pet names, no special characters

Return ONLY the slug, no explanation.`;
        maxTokens = 20;
        break;

      case "blog_h1":
        prompt = `Create an engaging H1 blog title about pet portraits or pet-related topics.
Topic/Theme: ${args.context || "pet portraits"}
Angle: ${args.additionalContext || "informative and emotional"}

Requirements:
- Compelling and click-worthy
- 8-12 words
- SEO-optimized
- Clear topic indication
- Emotionally resonant

Return ONLY the H1 title, no quotes.`;
        maxTokens = 50;
        break;

      case "blog_h2":
        prompt = `Create an H2 subheading for a blog post section.
Main topic: ${args.context || "pet portraits"}
Section focus: ${args.additionalContext || ""}

Requirements:
- Clear and descriptive
- 5-10 words
- Supports the main topic
- Scannable for readers

Return ONLY the H2 heading, no quotes.`;
        maxTokens = 40;
        break;

      case "blog_h3":
        prompt = `Create an H3 subheading for a blog post subsection.
Topic context: ${args.context || "pet portraits"}
Specific focus: ${args.additionalContext || ""}

Requirements:
- Specific and focused
- 4-8 words
- Supports the parent section

Return ONLY the H3 heading, no quotes.`;
        maxTokens = 30;
        break;

      case "blog_post":
        prompt = `Write a 500-word blog post for PetPortraits.us.com.
Topic: ${args.context || "The Art of Pet Portraits"}
Focus/Angle: ${args.additionalContext || "Why pet owners love custom watercolor art"}

Requirements:
- Exactly 450-550 words
- Engaging introduction that hooks readers
- 3-4 clear sections with implied H2 headers (mark with **)
- Include emotional storytelling elements
- Naturally incorporate SEO keywords
- End with a soft call-to-action mentioning PetPortraits.us.com
- Warm, heartfelt tone
- Include specific details about watercolor art techniques
- Make it shareable and valuable

Write the complete blog post now:`;
        maxTokens = 1000;
        break;
    }

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: ADMIN_CONTENT_PROMPT },
            { role: "user", content: prompt }
          ],
          max_tokens: maxTokens,
          temperature: 0.8,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Grok API error:", errorText);
        throw new Error(`Grok API error: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content?.trim();

      if (!content) {
        throw new Error("No content generated");
      }

      return { content };
    } catch (error) {
      console.error("Error generating content:", error);
      throw new Error("Failed to generate content");
    }
  },
});

// Full SEO Blog Post Generator from Keyword
// Bulk Product Content Generator
export const generateProductContent = action({
  args: {
    productId: v.string(),
    productName: v.string(),
    animal: v.string(),
    style: v.string(),
  },
  handler: async (_, args) => {
    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey) {
      throw new Error("GROK_API_KEY is not set");
    }
    
    // Generate the description using our template directly
    const productTitle = args.productName;
    const description = `Download this ${productTitle} today! Whether you're a devoted pet lover or simply drawn to animal art, this piece adds heart and personality to your home.

Why You'll Love Our ${productTitle}:

✔ Ready-to-hang / ready-to-display artwork
✔ High-resolution, professionally crafted piece
✔ Rich colors and fine details that stand out
✔ Complements modern, cozy, and minimalist interiors
✔ A thoughtful gift for animal lovers

Perfect For:

🏡 Living rooms, bedrooms, offices
🎁 Gifts for pet lovers
🐾 Animal art collectors
🖼️ Gallery walls

Limited Availability:

This is a curated gallery piece with limited availability. This ${productTitle} does not exist anywhere else—one of a kind.

Add This Artwork to Your Collection Today!`;

    // Just ask AI for a short meta description
    const prompt = `Write a warm, inviting meta description (150-160 characters) for a ${args.animal} ${args.style} artwork called "${args.productName}". Focus on it being perfect for pet lovers and home decor. Return ONLY the meta description text, nothing else.`;
    
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: "You are a creative writer. Return only the requested text, no quotes or extra formatting." },
            { role: "user", content: prompt }
          ],
          max_tokens: 100,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Grok API error:", errorText);
        throw new Error(`Grok API error: ${response.status}`);
      }

      const data = await response.json();
      let metaDescription = data.choices?.[0]?.message?.content?.trim() || '';
      
      // Clean up any quotes
      metaDescription = metaDescription.replace(/^["']|["']$/g, '');

      const animalLower = args.animal.toLowerCase().replace(/\s+/g, '-');
      const styleLower = args.style.toLowerCase().replace(/\s+/g, '-');

      return {
        title: args.productName,
        metaDescription: metaDescription || `Beautiful ${args.animal} ${args.style} artwork perfect for pet lovers. One-of-a-kind gallery piece for your home. Shop now!`,
        description: description,
        altText: `${args.style} ${args.animal} portrait artwork for home decor`,
        slug: `${animalLower}-${styleLower}-portrait`
      };
    } catch (error) {
      console.error("Error generating product content:", error);
      // Return with template even if AI fails
      const animalLower = args.animal.toLowerCase().replace(/\s+/g, '-');
      const styleLower = args.style.toLowerCase().replace(/\s+/g, '-');
      
      return {
        title: args.productName,
        metaDescription: `Beautiful ${args.animal} ${args.style} artwork perfect for pet lovers. One-of-a-kind gallery piece for your home. Shop now!`,
        description: description,
        altText: `${args.style} ${args.animal} portrait artwork for home decor`,
        slug: `${animalLower}-${styleLower}-portrait`
      };
    }
  },
});

// Generate everything from product title keyword
export const generateFromTitle = action({
  args: {
    productTitle: v.string(),
  },
  handler: async (_, args) => {
    const productTitle = args.productTitle;
    
    // Helper function to extract animal and style from title (no AI needed)
    const extractFromTitle = (title: string) => {
      const titleLower = title.toLowerCase();
      let animal = 'Pet';
      let style = 'Watercolor';
      
      const animals = ['golden retriever', 'german shepherd', 'labrador retriever', 'french bulldog', 'labrador', 'poodle', 'bulldog', 'husky', 'beagle', 'corgi', 'pomeranian', 'chihuahua', 'dachshund', 'boxer', 'rottweiler', 'shih tzu', 'yorkie', 'yorkshire terrier', 'maltese', 'schnauzer', 'border collie', 'australian shepherd', 'great dane', 'doberman', 'mastiff', 'pitbull', 'pit bull', 'akita', 'shiba inu', 'samoyed', 'bernese', 'newfoundland', 'saint bernard', 'basset hound', 'bloodhound', 'greyhound', 'whippet', 'dalmatian', 'cocker spaniel', 'springer spaniel', 'cavalier', 'papillon', 'pug', 'boston terrier', 'jack russell', 'westie', 'scottie', 'dog', 'puppy', 'persian cat', 'siamese cat', 'maine coon', 'ragdoll', 'bengal cat', 'british shorthair', 'scottish fold', 'sphynx', 'abyssinian', 'russian blue', 'tabby', 'calico', 'tuxedo cat', 'cat', 'kitten', 'bird', 'parrot', 'cockatiel', 'parakeet', 'macaw', 'cockatoo', 'finch', 'canary', 'lovebird', 'rabbit', 'bunny', 'hamster', 'guinea pig', 'ferret', 'chinchilla', 'horse', 'pony', 'turtle', 'tortoise', 'fish', 'goldfish', 'betta', 'snake', 'lizard', 'gecko', 'iguana', 'hedgehog'];
      
      for (const a of animals) {
        if (titleLower.includes(a)) {
          animal = a.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          break;
        }
      }
      
      const styles = ['watercolor', 'royal watercolor', 'oil painting', 'oil', 'acrylic', 'portrait', 'heritage', 'vintage', 'modern', 'classic', 'renaissance', 'impressionist', 'abstract', 'realistic', 'minimalist', 'pop art', 'charcoal', 'pastel', 'digital'];
      for (const s of styles) {
        if (titleLower.includes(s)) {
          style = s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          break;
        }
      }
      
      return { animal, style };
    };
    
    // Extract animal and style from title directly (fast, no AI)
    const { animal, style } = extractFromTitle(productTitle);
    
    // Generate the description using our template
    const description = `Download this ${productTitle} today! Whether you're a devoted pet lover or simply drawn to animal art, this piece adds heart and personality to your home.

Why You'll Love Our ${productTitle}:

✔ Ready-to-hang / ready-to-display artwork
✔ High-resolution, professionally crafted piece
✔ Rich colors and fine details that stand out
✔ Complements modern, cozy, and minimalist interiors
✔ A thoughtful gift for animal lovers

Perfect For:

🏡 Living rooms, bedrooms, offices
🎁 Gifts for pet lovers
🐾 Animal art collectors
🖼️ Gallery walls

Limited Availability:

This is a curated gallery piece with limited availability. This ${productTitle} does not exist anywhere else—one of a kind.

Add This Artwork to Your Collection Today!`;

    const animalLower = animal.toLowerCase().replace(/\s+/g, '-');
    const styleLower = style.toLowerCase().replace(/\s+/g, '-');
    const metaDescription = `Beautiful ${animal} ${style} artwork perfect for pet lovers. Unique, one-of-a-kind gallery piece for your home. Shop now!`;

    return {
      animal: animal,
      style: style,
      metaDescription: metaDescription,
      description: description,
      altText: `${style} ${animal} portrait artwork for home decor`,
      slug: `${animalLower}-${styleLower}-portrait`
    };
  },
});

export const generateFullBlogPost = action({
  args: {
    keyword: v.string(),
    relatedPosts: v.optional(v.array(v.object({
      title: v.string(),
      slug: v.string(),
    }))),
  },
  handler: async (_, args) => {
    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey) {
      throw new Error("GROK_API_KEY is not set");
    }

    // Build internal links section for the prompt
    const internalLinksSection = args.relatedPosts && args.relatedPosts.length > 0
      ? `\n\nIMPORTANT - Internal Linking (SEO Silo):
You MUST naturally incorporate these internal links within the blog content. Use the exact blog title as anchor text:
${args.relatedPosts.map(p => `- Link to "${p.title}" using anchor text "${p.title}" (URL: /blog/${p.slug})`).join('\n')}
Place these links naturally within relevant paragraphs, not as a list at the end.`
      : '';

    const prompt = `Write a comprehensive, SEO-optimized, 100% plagiarism-free blog post for PetPortraits.us.com.

TARGET KEYWORD: "${args.keyword}"

STRICT REQUIREMENTS:
1. LENGTH: Exactly 500-600 words
2. STRUCTURE: Use proper heading hierarchy
   - One H1 (the title) - include the keyword naturally
   - 3-4 H2 sections - each should support the main topic
   - 2-3 H3 subsections under relevant H2s
3. SEO OPTIMIZATION:
   - Include target keyword in H1, first paragraph, and naturally throughout
   - Use related LSI keywords naturally
   - Write for humans first, search engines second
4. ORIGINALITY: Write completely unique, plagiarism-free content
5. TONE: Warm, heartfelt, and emotionally engaging - perfect for pet owners
6. Include specific details about watercolor art and pet portraits
7. End with a natural call-to-action mentioning PetPortraits.us.com${internalLinksSection}

FORMAT YOUR RESPONSE EXACTLY LIKE THIS:
===H1===
[Your compelling H1 title here]
===END H1===

===H2===
[First H2 heading]
===END H2===
[Paragraph content for this section...]

===H3===
[H3 subheading if needed]
===END H3===
[Paragraph content...]

===H2===
[Second H2 heading]
===END H2===
[Continue with more content...]

[Continue this pattern for all sections]

Write the complete blog post now:`;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: ADMIN_CONTENT_PROMPT },
            { role: "user", content: prompt }
          ],
          max_tokens: 1500,
          temperature: 0.85,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Grok API error:", errorText);
        throw new Error(`Grok API error: ${response.status}`);
      }

      const data = await response.json();
      const rawContent = data.choices?.[0]?.message?.content?.trim();

      if (!rawContent) {
        throw new Error("No content generated");
      }

      // Parse the structured response into content blocks
      const blocks: Array<{ type: 'h1' | 'h2' | 'h3' | 'text'; value: string }> = [];
      let title = '';
      
      // Extract H1 title
      const h1Match = rawContent.match(/===H1===([\s\S]*?)===END H1===/);
      if (h1Match) {
        title = h1Match[1].trim();
      }
      
      // Process the rest of the content
      let content = rawContent;
      
      // Extract and process H2s
      const h2Regex = /===H2===([\s\S]*?)===END H2===/g;
      let h2Match;
      while ((h2Match = h2Regex.exec(content)) !== null) {
        blocks.push({ type: 'h2', value: h2Match[1].trim() });
      }
      
      // Extract and process H3s
      const h3Regex = /===H3===([\s\S]*?)===END H3===/g;
      let h3Match;
      while ((h3Match = h3Regex.exec(content)) !== null) {
        blocks.push({ type: 'h3', value: h3Match[1].trim() });
      }
      
      // Remove all markers and split remaining text into paragraphs
      let cleanContent = content
        .replace(/===H1===[\s\S]*?===END H1===/g, '')
        .replace(/===H2===[\s\S]*?===END H2===/g, '|||H2|||')
        .replace(/===H3===[\s\S]*?===END H3===/g, '|||H3|||')
        .trim();
      
      // Split by section markers and rebuild
      const finalBlocks: Array<{ type: 'h1' | 'h2' | 'h3' | 'text'; value: string }> = [];
      const sections = cleanContent.split(/\|\|\|H[23]\|\|\|/);
      let h2Index = 0;
      let h3Index = 0;
      
      // Get all headings in order
      const allH2s = [...rawContent.matchAll(/===H2===([\s\S]*?)===END H2===/g)].map(m => m[1].trim());
      const allH3s = [...rawContent.matchAll(/===H3===([\s\S]*?)===END H3===/g)].map(m => m[1].trim());
      
      sections.forEach((section, index) => {
        const trimmed = section.trim();
        if (!trimmed) return;
        
        // Add paragraph text
        const paragraphs = trimmed.split('\n\n').filter(p => p.trim());
        paragraphs.forEach(p => {
          if (p.trim()) {
            finalBlocks.push({ type: 'text', value: p.trim() });
          }
        });
        
        // Check if next section needs a heading
        if (index < sections.length - 1) {
          // Determine if it's H2 or H3 based on original content order
          const remainingContent = rawContent.slice(rawContent.indexOf(sections[index]));
          const nextH2Pos = remainingContent.indexOf('===H2===');
          const nextH3Pos = remainingContent.indexOf('===H3===');
          
          if (nextH2Pos !== -1 && (nextH3Pos === -1 || nextH2Pos < nextH3Pos) && h2Index < allH2s.length) {
            finalBlocks.push({ type: 'h2', value: allH2s[h2Index++] });
          } else if (nextH3Pos !== -1 && h3Index < allH3s.length) {
            finalBlocks.push({ type: 'h3', value: allH3s[h3Index++] });
          }
        }
      });

      // Generate URL slug from title
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 60);

      return {
        title,
        slug,
        content: finalBlocks.length > 0 ? finalBlocks : [{ type: 'text' as const, value: rawContent }],
        rawContent
      };
    } catch (error) {
      console.error("Error generating blog post:", error);
      throw new Error("Failed to generate blog post");
    }
  },
});

// Generate AI reviews for products
export const generateReviews = action({
  args: {
    productName: v.string(),
    animal: v.string(),
    style: v.string(),
    count: v.optional(v.number()), // Number of reviews to generate (default 3)
  },
  handler: async (_, args) => {
    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey) {
      throw new Error("GROK_API_KEY is not set");
    }

    const reviewCount = args.count || 3;

    const prompt = `Generate ${reviewCount} authentic, unique customer reviews for a pet portrait product.

PRODUCT DETAILS:
- Product: ${args.productName}
- Animal Type: ${args.animal}
- Art Style: ${args.style}

REQUIREMENTS FOR EACH REVIEW:
1. NAME: Use realistic first name + last initial (e.g., "Sarah M.", "James T.", "Maria L.")
   - Mix of male and female names
   - Diverse name origins (American, Hispanic, Asian, European)
   
2. RATING: 4 or 5 stars (satisfied customers)

3. REVIEW TEXT (40-100 words each):
   - Write from the perspective of a real customer who received their pet portrait
   - Mention specific details about their ${args.animal}
   - Reference the ${args.style} quality/style
   - Include emotional elements (memories, gifts, reactions)
   - Vary the tone: some enthusiastic, some heartfelt, some practical
   - NO generic phrases like "I love it" alone - be specific
   - Include details like: how it looks on their wall, gift reactions, capturing personality, etc.

EXAMPLES OF GOOD REVIEWS:
- "The watercolor perfectly captured my golden retriever Max's playful expression. When I hung it in our living room, my husband actually teared up. The detail in his fur is incredible!"
- "Ordered this as a memorial for my cat Luna who passed last year. The artist captured her curious eyes exactly how I remember them. Worth every penny."
- "My mom cried happy tears when she opened this portrait of her beagle on Mother's Day. The heritage style looks so elegant in her home office."

Return ONLY a valid JSON array with NO markdown formatting:
[{"name":"[Name]","rating":[4 or 5],"text":"[Review text]"},...]`;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: "You are an expert at writing authentic, emotionally resonant customer reviews. Always return valid JSON arrays with no markdown formatting." },
            { role: "user", content: prompt }
          ],
          max_tokens: 1000,
          temperature: 0.9,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Grok API error:", errorText);
        throw new Error(`Grok API error: ${response.status}`);
      }

      const data = await response.json();
      let content = data.choices?.[0]?.message?.content?.trim();

      if (!content) {
        throw new Error("No content generated");
      }

      // Clean up markdown code blocks
      content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

      try {
        const reviews = JSON.parse(content);
        
        if (!Array.isArray(reviews)) {
          throw new Error("Response is not an array");
        }

        return reviews.map((review: { name?: string; rating?: number; text?: string }) => ({
          name: review.name || "Happy Customer",
          rating: Math.min(5, Math.max(4, review.rating || 5)),
          text: review.text || "Amazing portrait, exceeded expectations!",
        }));
      } catch (e) {
        console.error("Failed to parse reviews JSON:", content);
        // Return fallback reviews
        return [
          {
            name: "Sarah M.",
            rating: 5,
            text: `The ${args.style.toLowerCase()} portrait of my ${args.animal.toLowerCase()} is absolutely stunning! It captures their personality perfectly. Highly recommend!`
          },
          {
            name: "Michael R.",
            rating: 5,
            text: `Ordered this as a gift and my wife was in tears. The quality and attention to detail is remarkable. Our ${args.animal.toLowerCase()} looks so lifelike!`
          },
          {
            name: "Jennifer L.",
            rating: 4,
            text: `Beautiful artwork that now hangs proudly in our living room. The ${args.style.toLowerCase()} style is elegant and timeless. Great customer experience too!`
          }
        ];
      }
    } catch (error) {
      console.error("Error generating reviews:", error);
      throw new Error("Failed to generate reviews");
    }
  },
});

// Generate AI reviews for bundles
export const generateBundleReviews = action({
  args: {
    bundleTitle: v.string(),
    bundleDescription: v.string(),
    productCount: v.number(),
    count: v.optional(v.number()), // Number of reviews to generate (default 3)
  },
  handler: async (_, args) => {
    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey) {
      throw new Error("GROK_API_KEY is not set");
    }

    const reviewCount = args.count || 3;

    const prompt = `Generate ${reviewCount} authentic, unique customer reviews for a pet portrait BUNDLE product.

BUNDLE DETAILS:
- Bundle Name: ${args.bundleTitle}
- Description: ${args.bundleDescription}
- Number of Portraits Included: ${args.productCount}

REQUIREMENTS FOR EACH REVIEW:
1. NAME: Use realistic first name + last initial (e.g., "Sarah M.", "James T.")
   
2. RATING: 4 or 5 stars

3. REVIEW TEXT (25-40 words MAXIMUM - keep it SHORT):
   - Brief, punchy review from bundle customer
   - Mention value, multiple portraits, or gifting
   - One or two sentences max
   - NO lengthy descriptions

EXAMPLES:
- "Perfect for our 3 dogs! Great value and museum-quality prints. Highly recommend."
- "Gave these as Christmas gifts to family. Everyone loved them! Amazing bundle deal."
- "Got portraits for all my pets at once. Saved money and the quality is stunning."

Return ONLY a valid JSON array with NO markdown:
[{"name":"[Name]","rating":[4 or 5],"text":"[Short review]"},...]`;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: "You are an expert at writing authentic, SHORT customer reviews for bundle products. Always return valid JSON arrays with no markdown formatting. Keep reviews under 40 words." },
            { role: "user", content: prompt }
          ],
          max_tokens: 600,
          temperature: 0.9,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Grok API error:", errorText);
        throw new Error(`Grok API error: ${response.status}`);
      }

      const data = await response.json();
      let content = data.choices?.[0]?.message?.content?.trim();

      if (!content) {
        throw new Error("No content generated");
      }

      // Clean up markdown code blocks
      content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

      try {
        const reviews = JSON.parse(content);
        
        if (!Array.isArray(reviews)) {
          throw new Error("Response is not an array");
        }

        return reviews.map((review: { name?: string; rating?: number; text?: string }) => ({
          name: review.name || "Happy Customer",
          rating: Math.min(5, Math.max(4, review.rating || 5)),
          text: review.text || "Amazing bundle, great value!",
        }));
      } catch (e) {
        console.error("Failed to parse bundle reviews JSON:", content);
        // Return fallback reviews - SHORT versions
        return [
          {
            name: "Sarah M.",
            rating: 5,
            text: `Perfect bundle! Great value for ${args.productCount} portraits. Gave them as gifts - everyone loved them!`
          },
          {
            name: "Michael R.",
            rating: 5,
            text: `Amazing quality portraits for all our pets. The bundle deal saved us so much. Highly recommend!`
          },
          {
            name: "Jennifer L.",
            rating: 4,
            text: `Great bundle for gifting! Museum-quality prints at an unbeatable price. Will order again.`
          }
        ];
      }
    } catch (error) {
      console.error("Error generating bundle reviews:", error);
      throw new Error("Failed to generate bundle reviews");
    }
  },
});
