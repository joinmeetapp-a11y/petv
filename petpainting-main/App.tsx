import React, { useState, useEffect } from 'react';
import { useConvex, useConvexAuth, useQuery, useMutation, useAction } from 'convex/react';
import { api } from './convex/_generated/api';
import { Header } from './components/Header';
import { ArtProcessor } from './components/ArtProcessor';
import { ResultDisplay } from './components/ResultDisplay';
import { FullGalleryPage } from './components/FullGalleryPage';
import { AdminCollectionPage } from './components/AdminCollectionPage';
import { ProductPage } from './components/ProductPage';
import { AppState, GenerationResult } from './types';
import { BlogListingPage } from './components/BlogListingPage';
import { BlogPostPage } from './components/BlogPostPage';
import { AdminBlogPage } from './components/AdminBlogPage';
import { SupportWidget } from './components/SupportWidget';
import { SEOLandingPage } from './components/SEOLandingPage';

import { AnimalWatercolorPage } from './components/AnimalWatercolorPage';
import { ProductLandingPage } from './components/ProductLandingPage';
import { AuthPage } from './components/AuthPage';
import { PricingPage } from './components/PricingPage';
import { StyleResultsPage } from './components/StyleResultsPage';
import { HomePage } from './components/HomePage';
import { MyPortraitsPage } from './components/MyPortraitsPage';
import { DOG_BREEDS, ANIMALS, getBreedBySlug, getAnimalBySlug } from './lib/seo-data';
import { animals as animalsList, getAnimalBySlug as getAnimalFromList } from './data/animals';

// --- Page Components ---

const ContentPageWrap: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="max-w-4xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <h1 className="text-3xl md:text-6xl font-display font-black text-black mb-12 tracking-tight leading-tight">{title}</h1>
    <div className="prose prose-lg max-w-none text-gray-700 font-medium leading-relaxed space-y-8">
      {children}
    </div>
  </div>
);

const AboutPage = () => (
  <ContentPageWrap title="The Art of Preservation">
    <div className="space-y-10">
      <p className="text-2xl text-lavender-400 font-bold italic leading-relaxed">
        "Every pet is a masterpiece of nature, deserving of a legacy that transcends time."
      </p>

      <div className="space-y-6">
        <h2 className="text-3xl font-display font-bold text-black">Our Founder's Vision</h2>
        <p>
          Pet Painting Store was born from a simple observation: the profound bond between a human and their pet is one of life's most beautiful stories, yet it is rarely captured with the artistic gravity it deserves. Traditional photography, while capturing a moment, often fails to capture the <em>soul</em> and <em>spirit</em> of a companion.
        </p>
        <p>
          In 2023, a group of classical painters and neural engineers came together with a singular goal: to modernize the heritage pet portrait. We wanted to move beyond simple digital filters and create a process that mimics the careful, intentional brushstrokes of the Old Masters.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-3xl font-display font-bold text-black">The Technology Behind the Art</h2>
        <p>
          Our proprietary AI engine has been trained on thousands of classical watercolor paintings, studying the techniques of master artists like J.M.W. Turner and Winslow Homer. Unlike simple photo filters that apply a generic overlay, our system analyzes each pet's unique features—the texture of their fur, the light in their eyes, the subtle expressions that make them who they are.
        </p>
        <p>
          The result is a truly custom piece of art that preserves your pet's personality while elevating their portrait to gallery-quality artwork. Each rendering takes into account lighting, composition, and the natural flow of watercolor pigments to create something that looks hand-painted by a professional artist.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-3xl font-display font-bold text-black">Why Watercolor?</h2>
        <p>
          Watercolor has been the medium of choice for pet portraiture for centuries. Its soft, flowing nature perfectly captures the warmth and gentleness of our animal companions. The translucent layers create depth and emotion that other mediums simply cannot replicate.
        </p>
        <p>
          Our "Heritage Watercolor" style specifically draws inspiration from 19th-century British and American pet portraiture, when wealthy families would commission artists to immortalize their beloved animals. We've made this timeless art form accessible to everyone.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-3xl font-display font-bold text-black">Our Commitment to Quality</h2>
        <p>
          Every portrait generated through our platform is rendered at professional print quality (300 DPI minimum). This means you can print your artwork on canvas, fine art paper, or wood at any size—from small desk frames to large wall pieces—without any loss of detail or quality.
        </p>
        <p>
          We believe that your pet's portrait should be something you're proud to display in your home for years to come. That's why we've invested heavily in ensuring that every technical aspect—from color accuracy to texture rendering—meets the highest standards.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-3xl font-display font-bold text-black">Join Our Community</h2>
        <p>
          Thousands of pet owners worldwide have trusted us to create lasting memories of their companions. Whether you're celebrating a new puppy, honoring a senior pet, or creating a memorial for a beloved friend who has passed, we're honored to be part of your journey.
        </p>
        <p>
          Thank you for choosing Pet Painting Store. We can't wait to help you create something beautiful.
        </p>
      </div>
    </div>
  </ContentPageWrap>
);

const PrivacyPage = () => (
  <ContentPageWrap title="Privacy & Data Integrity">
    <div className="space-y-10">
      <div className="p-8 bg-white border-l-4 border-lavender-400 rounded-r-2xl">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Effective Date: January 1, 2024</p>
        <p className="font-medium text-gray-800">Your privacy is not just a policy for us; it is a fundamental pillar of our relationship with pet owners worldwide.</p>
      </div>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">1. Information We Collect</h3>
        <p>
          When you use Pet Painting Store, we collect only the information necessary to provide you with beautiful pet portraits:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Photos:</strong> The pet photos you upload for transformation</li>
          <li><strong>Pet Names:</strong> Optional names you provide for personalization</li>
          <li><strong>Email Address:</strong> If you choose to receive your artwork via email</li>
          <li><strong>Payment Information:</strong> Processed securely through our payment provider (we never store your credit card details)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">2. How We Use Your Information</h3>
        <p>
          We use your information solely to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Generate your custom watercolor pet portrait</li>
          <li>Deliver your finished artwork to you</li>
          <li>Process your payment securely</li>
          <li>Provide customer support if you need assistance</li>
          <li>Send you order confirmations and important service updates</li>
        </ul>
        <p className="mt-4">
          <strong>We will never:</strong> Sell your photos, share them with third parties for marketing purposes, or use them for any purpose other than creating your artwork.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">3. Data Storage and Security</h3>
        <p>
          Your photos are processed in a secure, transient environment. Here's what that means:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Photos are temporarily stored only during the rendering process</li>
          <li>Once your portrait is generated and delivered, the original photo is automatically deleted from our servers</li>
          <li>We use industry-standard encryption (SSL/TLS) to protect data in transit</li>
          <li>Our servers are hosted in secure, SOC 2 compliant data centers</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">4. Your Rights</h3>
        <p>
          You have complete control over your data:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Access:</strong> You can request a copy of any data we have about you</li>
          <li><strong>Deletion:</strong> You can request that we delete your information at any time</li>
          <li><strong>Correction:</strong> You can update or correct any information you've provided</li>
          <li><strong>Opt-Out:</strong> You can unsubscribe from marketing emails at any time</li>
        </ul>
        <p className="mt-4">
          To exercise any of these rights, simply email us at <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 underline">hello@petpainting.store</a>
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">5. Cookies and Tracking</h3>
        <p>
          We use minimal cookies to ensure the website functions properly. These include:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Essential Cookies:</strong> Required for the site to work (e.g., remembering items in your cart)</li>
          <li><strong>Analytics:</strong> We use privacy-focused analytics to understand how people use our site and improve it</li>
        </ul>
        <p className="mt-4">
          We do not use advertising cookies or sell your browsing data to third parties.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">6. Children's Privacy</h3>
        <p>
          Our service is not directed to children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us immediately.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">7. Changes to This Policy</h3>
        <p>
          We may update this privacy policy from time to time. If we make significant changes, we'll notify you by email or through a prominent notice on our website. The "Effective Date" at the top of this page will always reflect when the policy was last updated.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">8. Contact Us</h3>
        <p>
          If you have any questions about this privacy policy or how we handle your data, please don't hesitate to reach out:
        </p>
        <div className="p-6 bg-white rounded-xl border border-cream-200">
          <p className="font-bold text-black">Email:</p>
          <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 text-lg">hello@petpainting.store</a>
        </div>
      </section>
    </div>
  </ContentPageWrap>
);

const TermsPage = () => (
  <ContentPageWrap title="Terms of Service">
    <div className="space-y-10">
      <div className="p-8 bg-white border-l-4 border-lavender-400 rounded-r-2xl">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Effective Date: January 1, 2024</p>
        <p className="font-medium text-gray-800">Please read these terms carefully before using our service.</p>
      </div>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">1. Agreement to Terms</h3>
        <p>
          By accessing or using Pet Painting Store ("the Service"), you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access the Service.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">2. Description of Service</h3>
        <p>
          Pet Painting Store provides an AI-powered service that transforms your pet photos into watercolor-style digital artwork. The Service includes:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Photo upload and processing</li>
          <li>AI-generated watercolor portrait creation</li>
          <li>High-resolution digital file delivery (300 DPI minimum)</li>
          <li>Optional customization features (signatures, framing effects)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">3. User Responsibilities</h3>
        <p>When using our Service, you agree to:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Only upload photos that you own or have permission to use</li>
          <li>Not upload any inappropriate, offensive, or illegal content</li>
          <li>Not use the Service to create artwork for commercial resale without our written permission</li>
          <li>Provide accurate information when making purchases</li>
          <li>Not attempt to reverse-engineer, hack, or abuse our AI technology</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">4. Intellectual Property Rights</h3>
        <p>
          <strong>Your Content:</strong> You retain all rights to the original photos you upload. By uploading photos, you grant us a limited license to process them solely for the purpose of creating your artwork.
        </p>
        <p className="mt-4">
          <strong>Generated Artwork:</strong> Once you purchase a portrait, you own the digital file and have the right to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Print it for personal use</li>
          <li>Share it on social media</li>
          <li>Give it as a gift</li>
          <li>Display it in your home or office</li>
        </ul>
        <p className="mt-4">
          You may <strong>not</strong> resell the artwork commercially, claim it as your own original work, or use it for mass production without our written consent.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">5. Payment Terms</h3>
        <p>
          All payments are processed securely through our payment provider. By making a purchase, you agree to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Pay the stated price at the time of purchase</li>
          <li>Provide accurate payment information</li>
          <li>Accept that all sales are final for digital goods (see our Refund Policy for exceptions)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">6. Service Availability</h3>
        <p>
          We strive to keep the Service available 24/7, but we cannot guarantee uninterrupted access. We reserve the right to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Perform maintenance and updates</li>
          <li>Modify or discontinue features with notice</li>
          <li>Refuse service to anyone for any reason</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">7. Limitation of Liability</h3>
        <p>
          To the maximum extent permitted by law, Pet Painting Store shall not be liable for:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Any indirect, incidental, or consequential damages</li>
          <li>Loss of data or profits</li>
          <li>Service interruptions or technical issues</li>
          <li>The quality of third-party printing services</li>
        </ul>
        <p className="mt-4">
          Our total liability is limited to the amount you paid for the Service.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">8. Disclaimer of Warranties</h3>
        <p>
          The Service is provided "as is" without warranties of any kind. While we strive for high-quality results, AI-generated art is inherently variable, and we cannot guarantee that every portrait will meet your exact expectations.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">9. Changes to Terms</h3>
        <p>
          We may update these Terms of Service from time to time. We will notify users of significant changes via email or a prominent notice on our website. Continued use of the Service after changes constitutes acceptance of the new terms.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">10. Governing Law</h3>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">11. Contact</h3>
        <p>
          If you have questions about these Terms of Service, please contact us:
        </p>
        <div className="p-6 bg-white rounded-xl border border-cream-200">
          <p className="font-bold text-black">Email:</p>
          <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 text-lg">hello@petpainting.store</a>
        </div>
      </section>
    </div>
  </ContentPageWrap>
);

const RefundsPage = () => (
  <ContentPageWrap title="Refund & Satisfaction Policy">
    <div className="space-y-10">
      <div className="p-8 bg-white border-l-4 border-lavender-400 rounded-r-2xl">
        <p className="font-medium text-gray-800">At Pet Painting Store, we want you to love your pet's portrait as much as we loved creating the technology that rendered it.</p>
      </div>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">Our Commitment to You</h3>
        <p>
          We understand that your pet is special, and their portrait should be perfect. While we cannot offer refunds on digital goods once delivered (as they cannot be "returned"), we are committed to your satisfaction.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">Before You Purchase</h3>
        <p>
          To ensure you're happy with your portrait:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Preview First:</strong> Our service generates a preview of your portrait before you pay. Take your time to review it carefully.</li>
          <li><strong>Check the Details:</strong> Zoom in to see the brushwork, colors, and overall composition.</li>
          <li><strong>Try Different Photos:</strong> If you're not satisfied with the preview, try uploading a different photo of your pet.</li>
          <li><strong>Read Our Tips:</strong> Check our photo tips section for guidance on getting the best results.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">Technical Issues</h3>
        <p>
          If you experience technical problems with your purchase, we're here to help:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>File Not Received:</strong> If you don't receive your high-resolution file within 24 hours, contact us immediately for a re-send.</li>
          <li><strong>Corrupted File:</strong> If your file is corrupted or won't open, we'll provide a replacement at no charge.</li>
          <li><strong>Wrong Resolution:</strong> If your file is not at least 300 DPI as promised, we'll provide a corrected version.</li>
        </ul>
        <p className="mt-4">
          For any technical issues, email us at <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 underline">hello@petpainting.store</a> with your order number.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">Quality Guarantee</h3>
        <p>
          We stand behind the quality of our AI technology. If your final portrait significantly differs from the preview you approved, or if there are obvious technical defects (artifacts, distortions, etc.), please contact us within 7 days of purchase.
        </p>
        <p className="mt-4">
          We will review your case and may offer:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>A re-render of your portrait at no charge</li>
          <li>Processing with a different photo of your pet</li>
          <li>In exceptional cases, a full refund</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">What We Cannot Refund</h3>
        <p>
          We cannot offer refunds for:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Subjective preferences ("I don't like the style" when the preview was approved)</li>
          <li>Issues with third-party printing services</li>
          <li>Changes of mind after downloading the file</li>
          <li>Poor source photo quality that was evident in the preview</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">How to Request a Refund</h3>
        <p>
          If you believe you qualify for a refund under our policy:
        </p>
        <ol className="list-decimal list-inside space-y-2 ml-4">
          <li>Email us at <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 underline">hello@petpainting.store</a></li>
          <li>Include your order number and a detailed explanation of the issue</li>
          <li>Attach screenshots if relevant</li>
          <li>We will respond within 2 business days</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">Processing Time</h3>
        <p>
          If a refund is approved, it will be processed within 5-7 business days and credited back to your original payment method.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-display font-bold text-black">Questions?</h3>
        <p>
          We're here to help! If you have any questions about our refund policy or need assistance with your order:
        </p>
        <div className="p-6 bg-white rounded-xl border border-cream-200">
          <p className="font-bold text-black mb-2">Customer Support:</p>
          <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 text-lg block">hello@petpainting.store</a>
        </div>
      </section>
    </div>
  </ContentPageWrap>
);

const ContactPage = () => (
  <ContentPageWrap title="Contact the Studio">
    <div className="space-y-12">
      <div className="bg-gradient-to-br from-cream-100 to-cream-200 p-12 md:p-16 rounded-[3rem] text-black shadow-2xl relative overflow-hidden group border border-cream-200">
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-black">We're here for you and your pet.</h2>
            <p className="text-gray-500 text-lg">Whether you have a question, need technical support, or just want to share your beautiful pet portrait with us, we'd love to hear from you.</p>
          </div>
          <div className="pt-8 border-t border-white/10">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Email Us</p>
            <a href="mailto:hello@petpainting.store" className="text-3xl md:text-5xl font-display font-black hover:text-lavender-400 transition-colors break-words">
              hello@petpainting.store
            </a>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-8 bg-white rounded-2xl border border-cream-200">
          <div className="w-12 h-12 bg-lavender-400 rounded-xl flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-black">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
            </svg>
          </div>
          <h3 className="text-xl font-display font-bold text-black mb-2">General Inquiries</h3>
          <p className="text-gray-500 mb-4">Questions about our service, pricing, or how it works?</p>
          <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 font-bold">hello@petpainting.store</a>
        </div>

        <div className="p-8 bg-white rounded-2xl border border-cream-200">
          <div className="w-12 h-12 bg-lavender-400 rounded-xl flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-black">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
            </svg>
          </div>
          <h3 className="text-xl font-display font-bold text-black mb-2">Technical Support</h3>
          <p className="text-gray-500 mb-4">Having trouble with your order or download?</p>
          <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 font-bold">hello@petpainting.store</a>
        </div>

        <div className="p-8 bg-white rounded-2xl border border-cream-200">
          <div className="w-12 h-12 bg-lavender-400 rounded-xl flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-black">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
            </svg>
          </div>
          <h3 className="text-xl font-display font-bold text-black mb-2">Refunds & Billing</h3>
          <p className="text-gray-500 mb-4">Questions about payments or refund requests?</p>
          <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 font-bold">hello@petpainting.store</a>
        </div>

        <div className="p-8 bg-white rounded-2xl border border-cream-200">
          <div className="w-12 h-12 bg-lavender-400 rounded-xl flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-black">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
            </svg>
          </div>
          <h3 className="text-xl font-display font-bold text-black mb-2">Privacy & Legal</h3>
          <p className="text-gray-500 mb-4">Concerns about data privacy or legal matters?</p>
          <a href="mailto:hello@petpainting.store" className="text-lavender-400 hover:text-lavender-200 font-bold">hello@petpainting.store</a>
        </div>
      </div>

      <div className="p-8 bg-white rounded-2xl border border-cream-200">
        <h3 className="text-2xl font-display font-bold text-black mb-4">Response Time</h3>
        <p className="text-gray-500">
          We typically respond to all inquiries within 24 hours during business days (Monday-Friday). For urgent technical issues, please mark your email as "URGENT" in the subject line.
        </p>
      </div>
    </div>
  </ContentPageWrap>
);

// --- Main App Component ---

const App: React.FC = () => {
  const { isAuthenticated, isLoading: authLoading } = useConvexAuth();
  const user = useQuery(api.userFunctions.me);
  const planLimits = useQuery(api.userFunctions.getPlanLimits);
  const ensureUser = useMutation(api.userFunctions.ensureUser);
  const transformImage = useAction(api.openai.transformImage);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [results, setResults] = useState<GenerationResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [checkingPayment, setCheckingPayment] = useState(true);

  const [currentPath, setCurrentPath] = useState(() => {
    let path = window.location.pathname;
    if (path.length > 1 && path.endsWith('/')) {
      path = path.slice(0, -1);
    }
    return path;
  });

  // Ensure user document exists when authenticated
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      ensureUser({}).catch((err) => console.error("Failed to ensure user:", err));
    }
  }, [isAuthenticated, authLoading]);

  // Path Navigation Helper
  const navigate = (path: string) => {
    console.log('[Routing] Navigating to:', path);
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
  };

  const convex = useConvex();

  useEffect(() => {
    const handlePopState = () => {
      let path = window.location.pathname;
      if (path.length > 1 && path.endsWith('/')) {
        path = path.slice(0, -1);
      }
      setCurrentPath(path);
      window.scrollTo(0, 0);
    };

    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');

      // Only intercept internal links that don't have target="_blank"
      if (
        anchor &&
        anchor.href.startsWith(window.location.origin) &&
        !anchor.hasAttribute('target') &&
        !anchor.getAttribute('href')?.startsWith('mailto:') &&
        !anchor.getAttribute('href')?.startsWith('#')
      ) {
        e.preventDefault();
        let path = anchor.getAttribute('href') || '/';
        // Normalize path: absolute to relative if needed, and strip trailing slash
        if (path.startsWith(window.location.origin)) {
          path = path.replace(window.location.origin, '');
        }
        if (path.length > 1 && path.endsWith('/')) {
          path = path.slice(0, -1);
        }
        navigate(path);
      }
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleLinkClick);

    // --- Post-Payment Success Handler ---
    const handlePaymentSuccess = async () => {
      const params = new URLSearchParams(window.location.search);
      const type = params.get('type');
      const id = params.get('id');

      console.log('[Payment Success] Current path:', currentPath);
      console.log('[Payment Success] Query params:', { type, id });
      console.log('[Payment Success] Full URL:', window.location.href);

      // Handle /download route with purchased items
      if (currentPath === '/download' && id && type) {
        console.log('[Payment Success] Processing purchase:', { type, id });

        if (type === 'fresh') {
          const savedResult = localStorage.getItem('pending-result');
          const savedSig = localStorage.getItem('pending-signature');
          if (savedResult) {
            const result = JSON.parse(savedResult);
            setResults([{ ...result, customSignature: savedSig || 'Mrs Saint Delafield' }]);
            setAppState(AppState.DOWNLOAD_READY);

            // Cleanup
            localStorage.removeItem('pending-result');
            localStorage.removeItem('pending-signature');
          }
        } else if (type === 'bundle') {
          console.log('[Payment Success] Fetching bundle:', id);
          const bundle = await convex.query(api.bundles.getById, { id: id as any });
          if (bundle && bundle.resolvedItems.length > 0) {
            console.log('[Payment Success] Bundle found:', bundle.title);

            const bundleResults: GenerationResult[] = bundle.resolvedItems.map((item: any) => ({
              imageUrl: item.url,
              type: 'watercolor-oil',
              originalImage: '',
              petName: item.name,
              customSignature: 'Mrs Saint Delafield'
            }));

            setResults(bundleResults);
            setAppState(AppState.DOWNLOAD_READY);

            // Mark as owned
            const owned = JSON.parse(localStorage.getItem('pet-studio-purchases') || '[]');
            bundle.resolvedItems.forEach((item: any) => {
              if (!owned.includes(item.id)) owned.push(item.id);
            });
            localStorage.setItem('pet-studio-purchases', JSON.stringify(owned));
          }
        } else if (type === 'single') {
          console.log('[Payment Success] Fetching product:', id);
          // Gallery purchase (single)
          const product = await convex.query(api.products.getProduct, { idOrSlug: id });
          if (product) {
            console.log('[Payment Success] Product found:', product.name);
            setResults([{
              imageUrl: product.url,
              type: 'watercolor-oil',
              originalImage: '',
              petName: product.name,
              customSignature: 'Mrs Saint Delafield'
            }]);
            setAppState(AppState.DOWNLOAD_READY);

            // Mark as owned
            const owned = JSON.parse(localStorage.getItem('pet-studio-purchases') || '[]');
            if (!owned.includes(product.id)) {
              owned.push(product.id);
              localStorage.setItem('pet-studio-purchases', JSON.stringify(owned));
            }
          }
        } else if (type === 'all-styles') {
          console.log('[Payment Success] Generating all styles');
          const savedResult = localStorage.getItem('pending-result');
          const savedSig = localStorage.getItem('pending-signature');
          if (savedResult) {
            const result = JSON.parse(savedResult) as GenerationResult;
            const sig = savedSig || 'Mrs Saint Delafield';

            // Show the watercolor result immediately + generating state
            setResults([{ ...result, customSignature: sig, styleName: 'Watercolor' }]);
            setAppState(AppState.GENERATING_STYLES);

            try {
              const [royalResult, oilResult] = await Promise.all([
                transformImage({ imageData: result.originalImage, petName: result.petName, style: 'royal_watercolor' }),
                transformImage({ imageData: result.originalImage, petName: result.petName, style: 'oil' }),
              ]);

              const allResults: GenerationResult[] = [
                { ...result, customSignature: sig, styleName: 'Watercolor' },
                {
                  imageUrl: royalResult.imageBase64,
                  type: 'watercolor-oil',
                  originalImage: result.originalImage,
                  petName: result.petName,
                  customSignature: sig,
                  styleName: 'Royal Watercolor',
                },
                {
                  imageUrl: oilResult.imageBase64,
                  type: 'watercolor-oil',
                  originalImage: result.originalImage,
                  petName: result.petName,
                  customSignature: sig,
                  styleName: 'Oil Painting',
                },
              ];

              setResults(allResults);
              setAppState(AppState.DOWNLOAD_READY);
            } catch (err) {
              console.error('Failed to generate additional styles:', err);
              // Fallback: show at least the watercolor
              setResults([{ ...result, customSignature: sig, styleName: 'Watercolor' }]);
              setAppState(AppState.DOWNLOAD_READY);
            }

            localStorage.removeItem('pending-result');
            localStorage.removeItem('pending-signature');
            localStorage.removeItem('pending-all-styles');
          }
        }

        // Clean URL parameters
        window.history.replaceState({}, '', '/download');
      }
      setCheckingPayment(false); // Done checking
    };

    // Check if we have payment params to verify
    const params = new URLSearchParams(window.location.search);
    if (params.get('type') && params.get('id')) {
      handlePaymentSuccess();
    } else {
      setCheckingPayment(false);
    }

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleLinkClick);
    };
  }, [convex, currentPath]);

  useEffect(() => {
    const metaMap: Record<string, { title: string; desc: string }> = {
      '/': { title: 'Pet Portrait From Your Photo | Pet Painting Store', desc: 'Create a custom pet portrait from your photo in seconds. Instant digital download with your pet’s name and signature included. Get started now!' },
      '/about': { title: 'The Story Behind Pet Painting Store | Pet Painting Store', desc: 'Discover how we combine classical heritage art with neural engineering to immortalize your companions.' },
      '/privacy': { title: 'Privacy Policy | Pet Painting Store', desc: 'Learn how we protect your pet photos and personal information using secure, transient neural processing.' },
      '/terms': { title: 'Terms of Service | Pet Painting Store', desc: 'The legal framework for using our AI pet portrait studio and your ownership rights.' },
      '/refunds': { title: 'Refund & Satisfaction Policy | Pet Painting Store', desc: 'Read our transparent policy regarding digital goods and technical rendering guarantees.' },
      '/contact': { title: 'Contact Us | Pet Painting Store', desc: 'Get in touch with our resident artists and support team at hello@petpainting.store.' },
      '/gallery': { title: 'Heritage Collection Gallery | Pet Painting Store', desc: 'Browse our collection of stunning custom pet portraits.' },
      '/admin/collection': { title: 'Admin - Manage Collection | Pet Painting Store', desc: 'Admin interface for curating the pet portrait gallery.' },
      '/blog': { title: 'The Heritage Journal | Pet Painting Store', desc: 'Exploring the timeless bond between humans and their companions through pet portrait art.' },
      '/admin/blog': { title: 'Admin - Manage Blog | Pet Painting Store', desc: 'Admin interface for creating and managing blog posts.' },
      '/pet-painting': { title: 'Custom Pet Portraits From Photo | Pet Painting Store', desc: 'Transform your pet photo into a stunning custom pet portrait. Dogs, cats, horses, birds, and more. Gallery-quality prints in seconds.' },
      '/dogs': { title: 'Dog Portraits | Pet Painting Store', desc: 'Browse our collection of custom dog portraits. Transform your dog photo into gallery-quality art.' },
      '/dogs/watercolor-painting': { title: 'Custom Dog Portrait From Photo | Pet Painting Store', desc: 'Turn your dog into a beautiful custom portrait from your photo. Custom pet portraits printed in gallery quality.' },
      '/cats': { title: 'Cat Portraits | Pet Painting Store', desc: 'Browse our collection of custom cat portraits. Transform your cat photo into gallery-quality art.' },
      '/cats/watercolor-painting': { title: 'Custom Cat Portrait From Photo | Pet Painting Store', desc: 'Turn your cat into a beautiful custom portrait from your photo. Custom pet portraits printed in gallery quality.' },
      '/horses': { title: 'Horse Portraits | Pet Painting Store', desc: 'Browse our collection of custom horse portraits. Transform your horse photo into gallery-quality art.' },
      '/horses/watercolor-painting': { title: 'Custom Horse Portrait From Photo | Pet Painting Store', desc: 'Turn your horse into a beautiful custom portrait from your photo. Custom pet portraits printed in gallery quality.' },
      '/birds': { title: 'Bird Portraits | Pet Painting Store', desc: 'Browse our collection of custom bird portraits. Transform your bird photo into gallery-quality art.' },
      '/birds/watercolor-painting': { title: 'Custom Bird Portrait From Photo | Pet Painting Store', desc: 'Turn your bird into a beautiful custom portrait from your photo. Custom pet portraits printed in gallery quality.' },
      '/rabbits': { title: 'Rabbit Portraits | Pet Painting Store', desc: 'Browse our collection of custom rabbit portraits. Transform your rabbit photo into gallery-quality art.' },
      '/rabbits/watercolor-painting': { title: 'Custom Rabbit Portrait From Photo | Pet Painting Store', desc: 'Turn your rabbit into a beautiful custom portrait from your photo. Custom pet portraits printed in gallery quality.' },
    };
    
    // For dynamic SEO pages, let the component handle meta tags
    const isSEOPage = (currentPath.startsWith('/dogs/') && currentPath.endsWith('/watercolor-painting')) ||
                      currentPath.match(/^\/[\w-]+\/watercolor-painting$/);
    if (!isSEOPage) {
      const current = metaMap[currentPath] || metaMap['/'];
      document.title = current.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', current.desc);
    }
  }, [currentPath]);

  const handleStart = () => {
    if (currentPath !== '/') {
      navigate('/');
      setTimeout(() => {
        const section = document.getElementById('create-section');
        section?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const section = document.getElementById('create-section');
      section?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProcessingComplete = (newResults: GenerationResult[]) => {
    setResults(newResults);
    setAppState(AppState.RESULT_ONE); // Or a new state for batch? RESULT_ONE works if we just display them.
    setError(null);
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  const handlePaymentComplete = async (finalSignature: string) => {
    if (results.length > 0) {
      const result = results[0];
      const sig = finalSignature;

      // Show watercolor immediately + generating state
      setResults([{ ...result, customSignature: sig, styleName: 'Watercolor' }]);
      setAppState(AppState.GENERATING_STYLES);
      navigate('/download');

      try {
        // Generate royal + oil in parallel
        const [royalResult, oilResult] = await Promise.all([
          transformImage({ imageData: result.originalImage, petName: result.petName, style: 'royal_watercolor' }),
          transformImage({ imageData: result.originalImage, petName: result.petName, style: 'oil' }),
        ]);

        setResults([
          { ...result, customSignature: sig, styleName: 'Watercolor' },
          { imageUrl: royalResult.imageBase64, type: 'watercolor-oil', originalImage: result.originalImage, petName: result.petName, customSignature: sig, styleName: 'Royal Watercolor' },
          { imageUrl: oilResult.imageBase64, type: 'watercolor-oil', originalImage: result.originalImage, petName: result.petName, customSignature: sig, styleName: 'Oil Painting' },
        ]);
        setAppState(AppState.DOWNLOAD_READY);
        window.scrollTo(0, 0);
      } catch (err) {
        console.error('Failed to generate additional styles:', err);
        // Fallback: show watercolor only
        setResults([{ ...result, customSignature: sig, styleName: 'Watercolor' }]);
        setAppState(AppState.DOWNLOAD_READY);
      }
    }
  };

  const handleReset = () => {
    setResults([]);
    setAppState(AppState.IDLE);
    setError(null);
    if (currentPath !== '/') navigate('/');
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentPath) {
      case '/about': return <AboutPage />;
      case '/privacy': return <PrivacyPage />;
      case '/terms': return <TermsPage />;
      case '/refunds': return <RefundsPage />;
      case '/contact': return <ContactPage />;
      case '/gallery': return <FullGalleryPage />;
      case '/admin/collection': return <AdminCollectionPage />;
      case '/auth': return <AuthPage onSuccess={() => navigate('/')} />;
      case '/pricing': return <PricingPage onClose={() => navigate('/')} userEmail={user?.email} />;
      case '/my-portraits': return <MyPortraitsPage onNavigate={navigate} />;

      case '/download':
        // Show download page for purchased items
        if (checkingPayment) return <div className="min-h-screen bg-white flex items-center justify-center text-black">Verifying Purchase...</div>;

        if (appState === AppState.GENERATING_STYLES) {
          return (
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8 animate-in fade-in duration-700">
                <div className="w-20 h-20 mx-auto bg-lavender-400/20 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-4xl">🎨</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-black text-black tracking-tight">Creating Your Premium Styles</h2>
                <p className="text-gray-500 font-medium text-lg max-w-md mx-auto">We're generating Royal Watercolor and Oil Painting versions of your pet. This takes about 30–60 seconds...</p>
                <div className="flex justify-center gap-8 pt-4">
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto border-2 border-green-300">
                      <span className="text-2xl">🎨</span>
                    </div>
                    <p className="text-xs font-bold text-green-600">Watercolor ✓</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 bg-lavender-400/20 rounded-full flex items-center justify-center mx-auto border-2 border-lavender-400/50 animate-pulse">
                      <span className="text-2xl">👑</span>
                    </div>
                    <p className="text-xs font-bold text-lavender-400 animate-pulse">Royal...</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 bg-lavender-400/20 rounded-full flex items-center justify-center mx-auto border-2 border-lavender-400/50 animate-pulse">
                      <span className="text-2xl">🖼️</span>
                    </div>
                    <p className="text-xs font-bold text-lavender-400 animate-pulse">Oil...</p>
                  </div>
                </div>
              </div>
            </div>
          );
        }

        if (appState === AppState.DOWNLOAD_READY && results.length > 0) {
          return <StyleResultsPage results={results} onReset={handleReset} onNavigate={navigate} />;
        }
        // If no result, redirect to gallery
        navigate('/gallery');
        return null;
      case '/blog':
      case '/blog/':
        console.log('[Routing] Rendering BlogListingPage');
        return <BlogListingPage />;
      case '/admin/blog':
      case '/admin/blog/':
        console.log('[Routing] Rendering AdminBlogPage');
        return <AdminBlogPage />;
      default:
        console.log('[Routing] Default route hit for:', currentPath);
        
        // SEO Routes - Pet Painting Hub
        if (currentPath === '/pet-painting') {
          return <SEOLandingPage type="root-hub" onStart={handleStart} />;
        }
        
        // SEO Routes - Blog
        if (currentPath.startsWith('/blog/')) {
          const slug = currentPath.split('/blog/')[1];
          if (!slug || slug === '/') return <BlogListingPage />;
          return <BlogPostPage slug={slug} />;
        }
        
        // SEO Routes - Dog Breed Watercolor Pages: /dogs/{breed}/watercolor-painting
        if (currentPath.match(/^\/dogs\/[\w-]+\/watercolor-painting$/)) {
          const parts = currentPath.split('/').filter(Boolean);
          const breedSlug = parts[1];
          const breed = getBreedBySlug(breedSlug);
          if (breed) {
            return <ProductLandingPage type="breed" slug={breedSlug} onStart={handleStart} />;
          }
        }
        
        // SEO Routes - Animal Watercolor Pages (100 animals): /{animal}/watercolor-painting
        if (currentPath.match(/^\/[\w-]+\/watercolor-painting$/)) {
          const parts = currentPath.split('/').filter(Boolean);
          const animalSlug = parts[0];
          
          // First check the new 100 animals list
          const animalFromList = getAnimalFromList(animalSlug);
          if (animalFromList) {
            return <ProductLandingPage type="animal" slug={animalSlug} onStart={handleStart} />;
          }
          
          // Fallback to original ANIMALS for backwards compatibility
          const animal = getAnimalBySlug(animalSlug);
          if (animal) {
            return <ProductLandingPage type="animal" slug={animalSlug} onStart={handleStart} />;
          }
        }
        
        // SEO Routes - Animal Hub Pages: /dogs, /cats, etc.
        if (currentPath.match(/^\/[\w-]+$/) && getAnimalBySlug(currentPath.slice(1))) {
          const animalSlug = currentPath.slice(1);
          return <SEOLandingPage type="animal-hub" animalSlug={animalSlug} onStart={handleStart} />;
        }
        
        // Product and Bundle Routes
        if (currentPath.startsWith('/product/')) {
          const parts = currentPath.split('/').filter(Boolean);
          const id = parts[parts.indexOf('product') + 1];
          return <ProductPage itemId={id} type="single" onBack={() => navigate('/gallery')} />;
        }
        if (currentPath.startsWith('/bundle/')) {
          const parts = currentPath.split('/').filter(Boolean);
          const id = parts[parts.indexOf('bundle') + 1];
          return <ProductPage itemId={id} type="bundle" onBack={() => navigate('/gallery')} />;
        }
        return (
          <>
            {appState === AppState.IDLE && (
              <>
                <HomePage onStart={handleStart} />
                <ArtProcessor onSuccess={handleProcessingComplete} onError={setError} />
              </>
            )}
            {error && (
              <div className="max-w-md mx-auto my-8 p-6 bg-red-950/30 border border-red-900/50 rounded-[2rem] text-red-400 flex items-center gap-4 animate-bounce">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 flex-shrink-0"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" /></svg>
                <p className="text-sm font-bold tracking-tight">{error}</p>
                <button onClick={() => setError(null)} className="ml-auto text-red-800 hover:text-red-400 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg></button>
              </div>
            )}
            {appState === AppState.RESULT_ONE && results.length > 0 && (
              <ResultDisplay firstResult={results[0]} onReset={handleReset} onPaymentComplete={handlePaymentComplete} onNavigate={navigate} />
            )}
            {appState === AppState.GENERATING_STYLES && (
              <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8 animate-in fade-in duration-700">
                <div className="w-20 h-20 mx-auto bg-lavender-400/20 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-4xl">🎨</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-black text-black tracking-tight">Creating Your Premium Styles</h2>
                <p className="text-gray-500 font-medium text-lg max-w-md mx-auto">We're generating Royal Watercolor and Oil Painting versions of your pet. This takes about 30–60 seconds...</p>
                <div className="flex justify-center gap-8 pt-4">
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto border-2 border-green-300">
                      <span className="text-2xl">🎨</span>
                    </div>
                    <p className="text-xs font-bold text-green-600">Watercolor ✓</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 bg-lavender-400/20 rounded-full flex items-center justify-center mx-auto border-2 border-lavender-400/50 animate-pulse">
                      <span className="text-2xl">👑</span>
                    </div>
                    <p className="text-xs font-bold text-lavender-400 animate-pulse">Royal...</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 bg-lavender-400/20 rounded-full flex items-center justify-center mx-auto border-2 border-lavender-400/50 animate-pulse">
                      <span className="text-2xl">🖼️</span>
                    </div>
                    <p className="text-xs font-bold text-lavender-400 animate-pulse">Oil...</p>
                  </div>
                </div>
                <div className="w-64 mx-auto h-2 bg-cream-200 rounded-full overflow-hidden">
                  <div className="h-full bg-lavender-400 rounded-full animate-[progress_60s_ease-in-out_forwards]" style={{ width: '0%', animation: 'progress 60s ease-in-out forwards' }}></div>
                </div>
              </div>
            )}
            {appState === AppState.DOWNLOAD_READY && results.length > 0 && (
              <StyleResultsPage results={results} onReset={handleReset} onNavigate={navigate} />
            )}
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-jakarta text-gray-900">
      <Header onNavigate={navigate} />
      <main className="flex-grow">{renderView()}</main>
      <SupportWidget 
        onStartUpload={handleStart} 
        onViewGallery={() => navigate('/gallery')} 
      />
      <footer className="py-20 px-8 bg-black text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-12 h-12 bg-lavender-400 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-8 h-8"><path d="M12 14c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4zm-4.5-4C8.6 10 9.5 10.9 9.5 12s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-6.5-5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" /></svg>
              </div>
              <a href="/" className="font-display font-extrabold text-2xl tracking-tight">Pet Painting Store</a>
            </div>
            <p className="text-gray-400 max-w-sm text-sm font-medium leading-relaxed">Pet Painting Store is a leading platform for <strong>custom pet portraits</strong>, pet portrait art, and digital pet artwork created from photos. Serving pet lovers worldwide.</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4 justify-center md:justify-end text-xs font-bold uppercase tracking-widest text-gray-500">
            <a href="/about" className="hover:text-white transition-colors">About Us</a>
            <a href="/gallery" className="hover:text-white transition-colors">Gallery</a>
            <a href="/contact" className="hover:text-white transition-colors">Contact</a>
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms</a>
            <a href="/refunds" className="hover:text-white transition-colors">Refunds</a>
            <a href="https://digg.com/@petportrait" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Pet Portrait Community</a>
            <a href="https://digg.com/pet-painting" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Pet Portrait Community</a>
            <a href="https://digg.com/pet-art" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Pet Art Community</a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-end text-[10px] font-medium tracking-wider text-gray-600 mt-6">
            <a href="/sitemap.xml" className="hover:text-gray-400 transition-colors">Sitemap</a>
          </div>
          <div className="mt-8 text-[8px] text-gray-700 text-center font-mono uppercase tracking-widest">
            Route: {currentPath} | v1.0.3
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-white/10 text-center text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]"><a href="/admin/collection" className="hover:text-gray-500 transition-colors" title="Admin">&copy;</a> 2026 Pet Painting Store — Custom Pet Portrait From Your Photo</div>
      </footer>
    </div>
  );
};

export default App;