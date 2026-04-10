import React, { useState, useEffect } from "react";
import { useQuery, useAction, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { CartNotification, ReviewSection, StarRating } from "./SocialProof";
import { Id } from "../convex/_generated/dataModel";
import type { Doc } from "../convex/_generated/dataModel";

// Paddle.js type declaration
declare global {
    interface Window {
        Paddle?: {
            Environment: {
                set: (env: string) => void;
            };
            Initialize: (options: { token: string }) => void;
            Checkout: {
                open: (options: {
                    items: Array<{ priceId: string; quantity: number }>;
                    customData?: Record<string, string>;
                    settings?: {
                        successUrl?: string;
                        displayMode?: string;
                        theme?: string;
                    };
                }) => void;
            };
        };
    }
}

interface ProductPageProps {
    itemId: string;
    type: 'single' | 'bundle';
    onBack: () => void;
}

// Type guard functions
function isProduct(doc: any): doc is Doc<"products"> {
    return doc && 'name' in doc && 'url' in doc && 'style' in doc && 'animal' in doc;
}

function isBundle(doc: any): doc is Doc<"bundles"> {
    return doc && 'title' in doc && 'items' in doc;
}

// Generate realistic review data
const generateReviews = (productName: string) => {
    const reviewTemplates = [
        {
            name: "Sarah M.",
            rating: 5,
            text: `Absolutely stunning! The watercolor technique captured ${productName}'s personality perfectly. The quality is museum-grade and it looks amazing in my living room.`,
            verified: true,
            helpfulCount: Math.floor(Math.random() * 15) + 5
        },
        {
            name: "Michael R.", 
            rating: 5,
            text: "The detail and artistry is incredible. You can see every whisker and the eyes are so lifelike. Worth every penny!",
            verified: true,
            helpfulCount: Math.floor(Math.random() * 12) + 3
        },
        {
            name: "Jennifer L.",
            rating: 5, 
            text: "This brought me to tears - it's like having my beloved pet with me forever. The Heritage Collection quality is unmatched.",
            verified: true,
            helpfulCount: Math.floor(Math.random() * 18) + 7
        },
        {
            name: "David K.",
            rating: 4,
            text: "Beautiful work! The watercolor style gives it such a classic, timeless feel. Perfect for any home decor.",
            verified: true,
            helpfulCount: Math.floor(Math.random() * 10) + 2
        },
        {
            name: "Lisa H.",
            rating: 5,
            text: "The framing and presentation exceeded my expectations. This is going to be treasured for generations.",
            verified: true,
            helpfulCount: Math.floor(Math.random() * 14) + 4
        }
    ];
    
    // Return 3-4 random reviews
    const shuffled = [...reviewTemplates].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.floor(Math.random() * 2) + 3);
};

// Generate social proof numbers
const generateSocialProof = () => {
    return {
        purchased: Math.floor(Math.random() * 150) + 50, // 50-199 purchases
        inCart: Math.floor(Math.random() * 12) + 3, // 3-14 in cart
        viewing: Math.floor(Math.random() * 8) + 2 // 2-9 viewing now
    };
};

export const ProductPage: React.FC<ProductPageProps> = ({ itemId, type, onBack }) => {
    const [isOwned, setIsOwned] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [view, setView] = useState<'studio' | 'lifestyle'>('lifestyle');
    const [showCartNotification, setShowCartNotification] = useState(false);
    const [fallbackReviews] = useState(() => generateReviews(itemId));
    const [socialProof] = useState(() => generateSocialProof());
    const [viewingCount, setViewingCount] = useState(socialProof.viewing);
    const getCheckoutSettings = useAction(api.paddle.getCheckoutSettings);
    const [paddleReady, setPaddleReady] = useState(false);
    const [checkoutSettings, setCheckoutSettings] = useState<{
        clientToken: string;
        priceIds: { single: string; fresh: string; bundle: string };
    } | null>(null);
    
    // Review form state
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [reviewForm, setReviewForm] = useState({ name: '', email: '', rating: 5, text: '', photoUrl: '' });
    const [isSubmittingReview, setIsSubmittingReview] = useState(false);
    const [reviewSubmitted, setReviewSubmitted] = useState(false);
    const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
    
    // Media upload mutations
    const generateUploadUrl = useMutation(api.media.generateUploadUrl);
    const getStorageUrl = useMutation(api.media.getStorageUrl);

    // Initialize Paddle
    useEffect(() => {
        const initPaddle = async () => {
            try {
                const settings = await getCheckoutSettings({});
                setCheckoutSettings(settings);
                
                if (window.Paddle) {
                    window.Paddle.Initialize({ token: settings.clientToken });
                    setPaddleReady(true);
                }
            } catch (err) {
                console.error("Failed to initialize Paddle:", err);
            }
        };
        initPaddle();
    }, []);

    // Convex Data Fetching - itemId is now treated as "lookupKey" (slug or ID)
    const shouldFetchItem = type === 'single' && !!itemId;
    const shouldFetchBundle = type === 'bundle' && !!itemId;

    const item = useQuery(api.products.getProduct, shouldFetchItem ? { idOrSlug: itemId } : "skip");
    const bundle = useQuery(api.bundles.getById, shouldFetchBundle ? { id: itemId as Id<"bundles"> } : "skip");
    
    // Fetch real reviews from Convex
    const productId = item?._id;
    const bundleId = bundle?._id;
    const productReviews = useQuery(
        api.reviews.getByProduct, 
        productId ? { productId: productId as Id<"products"> } : "skip"
    ) || [];
    const bundleReviews = useQuery(
        api.reviews.getByBundle,
        bundleId ? { bundleId: bundleId as Id<"bundles"> } : "skip"
    ) || [];
    const reviewStats = useQuery(
        api.reviews.getStats,
        productId ? { productId: productId as Id<"products"> } : "skip"
    );
    const bundleReviewStats = useQuery(
        api.reviews.getBundleStats,
        bundleId ? { bundleId: bundleId as Id<"bundles"> } : "skip"
    );
    const submitReview = useMutation(api.reviews.submit);
    const submitBundleReview = useMutation(api.reviews.submitBundleReview);
    
    // Use real reviews if available, otherwise fall back to generated ones
    // For bundles, use bundle reviews; for products, use product reviews
    const reviews = type === 'bundle' 
        ? (bundleReviews.length > 0 ? bundleReviews : fallbackReviews)
        : (productReviews.length > 0 ? productReviews : fallbackReviews);
    const reviewsEnabled = item && 'reviewsEnabled' in item ? (item.reviewsEnabled !== false) : true;
    const currentReviewStats = type === 'bundle' ? bundleReviewStats : reviewStats;

    // Determine loading/not-found state
    const isLoading = (shouldFetchItem && item === undefined) || (shouldFetchBundle && bundle === undefined);
    const isNotFound = !itemId || (type === 'single' && item === null) || (type === 'bundle' && bundle === null);

    // Type-safe access to product/bundle properties with type guards
    const product = type === 'single' && item && isProduct(item) ? item : null;
    const bundleData = type === 'bundle' && bundle && isBundle(bundle) ? bundle : null;

    // Simulate live viewing count fluctuation
    useEffect(() => {
        const interval = setInterval(() => {
            setViewingCount(prev => {
                const change = Math.random() > 0.5 ? 1 : -1;
                const newCount = prev + change;
                return Math.max(1, Math.min(15, newCount));
            });
        }, 8000 + Math.random() * 12000); // Every 8-20 seconds

        return () => clearInterval(interval);
    }, []);

    // Initial check for ownership
    useEffect(() => {
        const owned = JSON.parse(localStorage.getItem('pet-studio-purchases') || '[]');
        if (owned.includes(itemId)) setIsOwned(true);
    }, [itemId]);

    const title = type === 'single' && product ? product.name : bundleData ? bundleData.title : '';
    const image = type === 'single' && product ? product.url : ''; // For bundle, show collage?
    const price = type === 'single' && product ? `$${product.price || '13'}` : '$29';
    const altText = type === 'single' && product ? (product.altText || `Portrait of ${product.name}`) : bundleData ? `Bundle: ${bundleData.title}` : '';
    const description = type === 'single' && product
        ? (product.metaDescription || `Buy a custom watercolor portrait of ${product.name}. High-quality digital art from your photo.`)
        : bundleData ? (bundleData.description || 'Exclusive pet portrait bundle.') : '';
    
    const slug = type === 'single' && product ? (product.slug || itemId) : itemId;
    const canonicalUrl = `${window.location.origin}/${type === 'single' ? 'product' : 'bundle'}/${slug}`;
    const pageTitle = type === 'single' && product 
        ? `${product.name} | Pet Painting Store`
        : bundleData 
        ? `${bundleData.title} | Pet Painting Store`
        : 'Custom Pet Portrait | Pet Painting Store';

    useEffect(() => {
        if (!title) return;
        
        // Update page title
        document.title = pageTitle;

        // Update or create meta description
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.setAttribute('name', 'description');
            document.head.appendChild(metaDesc);
        }
        metaDesc.setAttribute('content', description);

        // Update or create canonical link
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', canonicalUrl);

        // Open Graph tags
        const ogTags = [
            { property: 'og:title', content: pageTitle },
            { property: 'og:description', content: description },
            { property: 'og:image', content: image },
            { property: 'og:url', content: canonicalUrl },
            { property: 'og:type', content: 'product' },
            { property: 'og:site_name', content: 'Pet Painting Store' },
            { property: 'product:price:amount', content: price.replace('$', '') },
            { property: 'product:price:currency', content: 'USD' },
        ];

        ogTags.forEach(({ property, content }) => {
            if (!content) return;
            let tag = document.querySelector(`meta[property="${property}"]`);
            if (!tag) {
                tag = document.createElement('meta');
                tag.setAttribute('property', property);
                document.head.appendChild(tag);
            }
            tag.setAttribute('content', content);
        });

        // Twitter Card tags
        const twitterTags = [
            { name: 'twitter:card', content: 'summary_large_image' },
            { name: 'twitter:title', content: pageTitle },
            { name: 'twitter:description', content: description },
            { name: 'twitter:image', content: image },
        ];

        twitterTags.forEach(({ name, content }) => {
            if (!content) return;
            let tag = document.querySelector(`meta[name="${name}"]`);
            if (!tag) {
                tag = document.createElement('meta');
                tag.setAttribute('name', name);
                document.head.appendChild(tag);
            }
            tag.setAttribute('content', content);
        });

        // Cleanup function to reset meta tags when component unmounts
        return () => {
            document.title = 'Custom Watercolor Pet Portrait | Pet Painting Store';
            const defaultDesc = 'Turn your favorite pet photo into a stunning watercolor pet portrait. Our AI-powered studio renders high-resolution, gallery-quality custom pet paintings in seconds.';
            const metaDescTag = document.querySelector('meta[name="description"]');
            if (metaDescTag) metaDescTag.setAttribute('content', defaultDesc);
        };
    }, [title, description, pageTitle, canonicalUrl, image, price]);

    const handleBuy = async () => {
        setIsProcessing(true);
        setShowCartNotification(true);
        setTimeout(() => setShowCartNotification(false), 3000);
        
        try {
            if (!window.Paddle || !checkoutSettings) {
                throw new Error('Paddle not initialized');
            }

            const successUrl = `${window.location.origin}/download?id=${itemId}&type=${type}`;
            const priceId = type === 'single' 
                ? checkoutSettings.priceIds.single 
                : type === 'bundle' 
                    ? checkoutSettings.priceIds.bundle 
                    : checkoutSettings.priceIds.fresh;

            window.Paddle.Checkout.open({
                items: [{ priceId, quantity: 1 }],
                customData: {
                    itemId: itemId,
                    purchaseType: type,
                },
                settings: {
                    successUrl: successUrl,
                    displayMode: "overlay",
                    theme: "dark"
                }
            });
        } catch (err: any) {
            console.error("Failed to create checkout:", err);
            alert(`Payment init failed: ${err.message}. Check console.`);
        } finally {
            setIsProcessing(false);
        }
    };

    // Handle review submission
    const handleSubmitReview = async () => {
        // For products, need productId; for bundles, need bundleId
        const hasValidId = type === 'single' ? !!productId : !!bundleId;
        
        if (!hasValidId || !reviewForm.name.trim() || !reviewForm.text.trim()) {
            alert('Please fill in your name and review');
            return;
        }
        
        setIsSubmittingReview(true);
        try {
            if (type === 'bundle' && bundleId) {
                await submitBundleReview({
                    bundleId: bundleId as Id<"bundles">,
                    name: reviewForm.name.trim(),
                    email: reviewForm.email.trim() || undefined,
                    rating: reviewForm.rating,
                    text: reviewForm.text.trim(),
                    photoUrl: reviewForm.photoUrl || undefined
                });
            } else if (productId) {
                await submitReview({
                    productId: productId as Id<"products">,
                    name: reviewForm.name.trim(),
                    email: reviewForm.email.trim() || undefined,
                    rating: reviewForm.rating,
                    text: reviewForm.text.trim(),
                    photoUrl: reviewForm.photoUrl || undefined
                });
            }
            
            setReviewSubmitted(true);
            setShowReviewForm(false);
            setReviewForm({ name: '', email: '', rating: 5, text: '', photoUrl: '' });
        } catch (err: any) {
            console.error('Failed to submit review:', err);
            alert(err.message || 'Failed to submit review. Please try again.');
        }
        setIsSubmittingReview(false);
    };
    
    // Handle photo upload for review
    const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Image must be less than 5MB');
            return;
        }
        
        setIsUploadingPhoto(true);
        try {
            // Get upload URL from Convex
            const uploadUrl = await generateUploadUrl();
            
            // Upload file
            const result = await fetch(uploadUrl, {
                method: 'POST',
                headers: { 'Content-Type': file.type },
                body: file
            });
            
            const { storageId } = await result.json();
            
            // Get the public URL from Convex storage
            const publicUrl = await getStorageUrl({ storageId });
            
            if (publicUrl) {
                setReviewForm({ ...reviewForm, photoUrl: publicUrl });
            }
        } catch (err) {
            console.error('Failed to upload photo:', err);
            alert('Failed to upload photo. Please try again.');
        }
        setIsUploadingPhoto(false);
    };

    // Star rating input component
    const StarRatingInput = ({ rating, onChange }: { rating: number; onChange: (r: number) => void }) => (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => onChange(star)}
                    className={`text-3xl transition-colors ${star <= rating ? 'text-teal-300' : 'text-gray-400'} hover:text-yellow-300`}
                >
                    ★
                </button>
            ))}
        </div>
    );

    // Living room mockup component - matches the upload preview lifestyle mockup
    const LivingRoomMockup = () => (
        <div className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border border-cream-200">
            <img src="/living-room-mockup.png" alt="Lifestyle Mockup" className="w-full h-full object-cover" />
            <div
                className="absolute"
                style={{
                    top: '14.5%',
                    left: '45.3%',
                    width: '39.3%',
                    height: '39.2%',
                    perspective: '1000px'
                }}
            >
                <div className="w-full h-full bg-white shadow-inner flex items-center justify-center relative overflow-hidden rounded">
                    {/* Pet image - fills entire frame */}
                    <img
                        src={image}
                        className="w-full h-full object-cover mix-blend-multiply"
                        alt={altText}
                    />
                    {/* Pet Name - Top Centered */}
                    <div className="absolute top-[2%] left-0 right-0 text-center pointer-events-none z-10">
                        <span className="font-signature text-[clamp(12px,4vw,24px)] text-black opacity-80 drop-shadow-sm">
                            {title}
                        </span>
                    </div>
                    {/* Subtle shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent pointer-events-none"></div>
                </div>
            </div>
        </div>
    );

    // Bundle preview component - shows individual canvas frames in a grid
    const BundlePreview = ({ bundleData }: { bundleData: any }) => {
        const bundleItems = bundleData?.resolvedItems || [];
        
        if (bundleItems.length === 0) {
            return <div className="text-gray-400">No items in bundle</div>;
        }

        return (
            <div className="grid grid-cols-2 gap-6 w-full">
                {bundleItems.map((item: any, idx: number) => (
                    <div
                        key={idx}
                        className="canvas-frame shadow-xl transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                    >
                        <div className="frame-bevel"></div>
                        <div className="canvas-inner bg-white aspect-square relative flex items-center justify-center p-2">
                            <img
                                src={item.url}
                                alt={item.name || 'Bundle item'}
                                className="max-w-full max-h-full object-contain mix-blend-multiply"
                            />
                            <div className="absolute top-[6%] left-0 right-0 text-center pointer-events-none">
                                <span className="font-signature text-sm md:text-xl text-black opacity-70">{item.name}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    // Automatically redirect to landing page if product/bundle not found
    // NOTE: This hook MUST be before any conditional returns to obey React's Rules of Hooks
    useEffect(() => {
        if (isNotFound) {
            window.history.pushState({}, '', '/');
            window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
        }
    }, [isNotFound]);

    if (isLoading) {
        return <div className="p-20 text-center text-black">Loading Masterpiece...</div>;
    }

    if (isNotFound) {
        // Show brief loading state while redirecting
        return <div className="p-20 text-center text-black">Redirecting...</div>;
    }

    return (
        <div className="min-h-screen bg-white py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <button onClick={onBack} className="text-gray-400 hover:text-black mb-8 flex items-center gap-2">
                    ← Back to Gallery
                </button>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Left Column - Visual */}
                    <div className="space-y-6">
                        {/* View Toggle - Only show for single products */}
                        {type === 'single' && (
                            <div className="flex gap-2 p-1 bg-white rounded-full border border-cream-200">
                                <button
                                    onClick={() => setView('lifestyle')}
                                    className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
                                        view === 'lifestyle'
                                            ? 'bg-white text-black'
                                            : 'text-gray-500 hover:text-black'
                                    }`}
                                >
                                    In Your Home
                                </button>
                                <button
                                    onClick={() => setView('studio')}
                                    className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
                                        view === 'studio'
                                            ? 'bg-white text-black'
                                            : 'text-gray-500 hover:text-black'
                                    }`}
                                >
                                    Studio View
                                </button>
                            </div>
                        )}

                        {/* Main Visual */}
                        {type === 'bundle' ? (
                            /* Bundle Preview - Individual canvas frames in grid */
                            <div className="space-y-4">
                                {bundleData?.items && bundleData.items.length > 0 ? (
                                    <BundlePreview bundleData={bundleData} />
                                ) : (
                                    <div className="text-gray-400 text-center py-12">Loading bundle...</div>
                                )}
                                <p className="text-gray-500 text-sm text-center italic">
                                    {bundleData?.resolvedItems?.length || bundleData?.items?.length || 0} heritage portraits included
                                </p>
                            </div>
                        ) : view === 'lifestyle' ? (
                            <div className="space-y-4">
                                <LivingRoomMockup />
                                <p className="text-gray-500 text-sm text-center italic">
                                    See how {title} looks in your living space
                                </p>
                            </div>
                        ) : (
                            <div className="canvas-frame shadow-2xl overflow-hidden relative group">
                                <div className="frame-bevel"></div>
                                <div className="canvas-inner bg-white aspect-square relative flex items-center justify-center">
                                    <img src={image} alt={altText} className="w-full h-full object-cover mix-blend-multiply" />
                                    {/* Pet name at top */}
                                    <div className="absolute top-[6%] left-0 right-0 text-center pointer-events-none z-10">
                                        <span className="font-signature text-4xl md:text-5xl text-black opacity-80">{title}</span>
                                    </div>
                                    {/* Subtle brand watermark at bottom */}
                                    {!isOwned && (
                                        <div className="absolute bottom-3 right-4 z-20 pointer-events-none">
                                            <span className="font-signature text-sm text-black/40 italic">Pet Painting Store</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Sales Content */}
                    <div className="space-y-8">
                        {/* Header */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 bg-lavender-100/50 text-lavender-200 border border-lavender-200/30 rounded-full text-xs font-black uppercase tracking-widest">
                                    Heritage Collection
                                </span>
                                <div className="flex items-center gap-1">
                                    <StarRating rating={4.9} size="sm" />
                                    <span className="text-gray-500 text-sm ml-2">({socialProof.purchased} purchased)</span>
                                </div>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-display font-black text-black tracking-tight">
                                {title}
                            </h1>
                            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
                                {(() => {
                                    const desc = product?.description || product?.metaDescription || bundleData?.description || 'Museum-quality watercolor portrait capturing every detail with timeless artistry';
                                    // Strip any leftover markdown bold markers
                                    const cleaned = desc.replace(/\*\*/g, '');
                                    // Split into paragraphs by double newlines
                                    const blocks = cleaned.split(/\n\n+/).filter((b: string) => b.trim());
                                    return blocks.map((block: string, i: number) => {
                                        const trimmed = block.trim();
                                        // Check if block is a list (lines starting with ✔, 🏡, 🎁, 🐾, 🖼, emoji, or bullet)
                                        const lines = trimmed.split('\n').filter((l: string) => l.trim());
                                        const isList = lines.length > 1 && lines.every((l: string) => /^[\u2714\u2713\u2022\u25CF\u25CB•\-\u2013\u2014]|^[\u{1F300}-\u{1FAFF}]/u.test(l.trim()));
                                        // Check if it's a heading-style line (ends with colon, short)
                                        const isHeading = trimmed.endsWith(':') && trimmed.length < 60 && !trimmed.includes('\n');
                                        // Check if it's a CTA (short, ends with ! or imperative)
                                        const isCTA = trimmed.length < 80 && (trimmed.endsWith('!') || trimmed.endsWith('Today!')) && !trimmed.includes('\n');

                                        if (isHeading) {
                                            return <h3 key={i} className="text-xl font-bold text-black pt-2">{trimmed}</h3>;
                                        }
                                        if (isCTA) {
                                            return <p key={i} className="text-xl font-bold text-lavender-200 pt-2">{trimmed}</p>;
                                        }
                                        if (isList) {
                                            return (
                                                <ul key={i} className="space-y-2 pl-1">
                                                    {lines.map((line: string, j: number) => (
                                                        <li key={j} className="text-gray-600">{line.trim()}</li>
                                                    ))}
                                                </ul>
                                            );
                                        }
                                        return <p key={i} className="text-gray-600">{trimmed}</p>;
                                    });
                                })()}
                            </div>
                        </div>

                        {/* Social Proof Bar */}
                        <div className="flex items-center gap-6 p-4 bg-white/80 border border-cream-200 rounded-xl">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-green-400 font-bold text-sm">{viewingCount} viewing now</span>
                            </div>
                            <div className="text-gray-500 text-sm">
                                🛒 {socialProof.inCart} in cart today
                            </div>
                            <div className="text-gray-500 text-sm">
                                ✨ {socialProof.purchased} total purchased
                            </div>
                        </div>

                        {/* Pricing */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <span className="text-5xl font-display font-black text-black">{price}</span>
                                <div className="text-gray-500">
                                    <div className="line-through text-sm">${(parseInt(price.slice(1)) * 1.5).toFixed(0)}</div>
                                    <div className="text-xs">Limited Time</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-green-400">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span className="font-bold text-sm">Instant Digital Download</span>
                            </div>
                            <div className="flex items-center gap-2 text-lavender-200">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                                <span className="font-bold text-sm">Watermark removed after purchase</span>
                            </div>
                        </div>

                        {/* Buy Button */}
                        <button
                            onClick={handleBuy}
                            disabled={isProcessing}
                            className="w-full py-6 bg-gradient-to-r from-lavender-400 to-lavender-500 hover:from-lavender-500 hover:to-lavender-600 text-white font-black text-xl uppercase tracking-widest rounded-2xl shadow-xl shadow-lavender-400/25 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? (
                                <div className="flex items-center justify-center gap-3">
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Processing...
                                </div>
                            ) : (
                                `Add to Cart • ${price}`
                            )}
                        </button>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-cream-200">
                            <div className="text-center space-y-2">
                                <div className="w-12 h-12 bg-cream-50 rounded-full flex items-center justify-center mx-auto">
                                    🎨
                                </div>
                                <div className="text-xs text-gray-500">Museum Quality</div>
                            </div>
                            <div className="text-center space-y-2">
                                <div className="w-12 h-12 bg-cream-50 rounded-full flex items-center justify-center mx-auto">
                                    ⚡
                                </div>
                                <div className="text-xs text-gray-500">Instant Download</div>
                            </div>
                            <div className="text-center space-y-2">
                                <div className="w-12 h-12 bg-cream-50 rounded-full flex items-center justify-center mx-auto">
                                    💯
                                </div>
                                <div className="text-xs text-gray-500">30-Day Guarantee</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="mt-20 space-y-12">
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl font-display font-black text-black">What Our Customers Say</h2>
                        <div className="flex items-center justify-center gap-2">
                            <StarRating rating={currentReviewStats?.average || 4.9} size="lg" />
                            <span className="text-gray-600 text-lg ml-3">
                                {currentReviewStats?.average || 4.9} out of 5 stars ({currentReviewStats?.count || socialProof.purchased} reviews)
                            </span>
                        </div>
                    </div>

                    {/* Write a Review Button */}
                    {((type === 'single' && reviewsEnabled) || type === 'bundle') && !showReviewForm && !reviewSubmitted && (
                        <div className="text-center">
                            <button
                                onClick={() => setShowReviewForm(true)}
                                className="px-8 py-4 bg-cream-50 hover:bg-cream-200 border border-cream-300 text-black rounded-2xl font-bold transition-colors flex items-center gap-3 mx-auto"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Write a Review
                            </button>
                        </div>
                    )}
                    
                    {/* Review Submitted Message */}
                    {reviewSubmitted && (
                        <div className="text-center p-6 bg-green-900/30 border border-green-700/50 rounded-2xl">
                            <div className="text-green-400 text-lg font-bold mb-2">✓ Thank you for your review!</div>
                            <p className="text-gray-500">Your review has been submitted and is pending approval.</p>
                        </div>
                    )}

                    {/* Review Form */}
                    {showReviewForm && (
                        <div className="bg-white/80 border border-cream-300 p-8 rounded-2xl max-w-2xl mx-auto space-y-6">
                            <h3 className="text-xl font-bold text-black">Write Your Review</h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Your Rating</label>
                                    <StarRatingInput 
                                        rating={reviewForm.rating} 
                                        onChange={(r) => setReviewForm({ ...reviewForm, rating: r })} 
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Your Name *</label>
                                    <input
                                        type="text"
                                        value={reviewForm.name}
                                        onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                                        placeholder="e.g. Sarah M."
                                        className="w-full px-4 py-3 bg-cream-50 border border-slate-600 rounded-xl text-black placeholder-slate-500 focus:border-lavender-400 focus:outline-none"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Email (optional)</label>
                                    <input
                                        type="email"
                                        value={reviewForm.email}
                                        onChange={(e) => setReviewForm({ ...reviewForm, email: e.target.value })}
                                        placeholder="your@email.com"
                                        className="w-full px-4 py-3 bg-cream-50 border border-slate-600 rounded-xl text-black placeholder-slate-500 focus:border-lavender-400 focus:outline-none"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Your Review *</label>
                                    <textarea
                                        value={reviewForm.text}
                                        onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
                                        placeholder="Share your experience with this portrait..."
                                        rows={4}
                                        className="w-full px-4 py-3 bg-cream-50 border border-slate-600 rounded-xl text-black placeholder-slate-500 focus:border-lavender-400 focus:outline-none resize-none"
                                    />
                                </div>
                                
                                {/* Photo Upload */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Add a Photo (optional)</label>
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handlePhotoUpload}
                                            className="hidden"
                                            id="review-photo-upload"
                                            disabled={isUploadingPhoto}
                                        />
                                        <label
                                            htmlFor="review-photo-upload"
                                            className={`flex items-center gap-2 px-4 py-2 bg-cream-200 hover:bg-cream-300 border border-slate-600 rounded-xl text-black cursor-pointer transition-colors ${isUploadingPhoto ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {isUploadingPhoto ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                    Uploading...
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    Upload Photo
                                                </>
                                            )}
                                        </label>
                                        {reviewForm.photoUrl && (
                                            <div className="relative">
                                                <img 
                                                    src={reviewForm.photoUrl} 
                                                    alt="Review photo preview" 
                                                    className="h-16 w-16 object-cover rounded-lg border border-slate-600"
                                                />
                                                <button
                                                    onClick={() => setReviewForm({ ...reviewForm, photoUrl: '' })}
                                                    className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-black text-xs hover:bg-red-600"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">Max 5MB. JPG, PNG, GIF accepted.</p>
                                </div>
                            </div>
                            
                            <div className="flex gap-4">
                                <button
                                    onClick={() => {
                                        setShowReviewForm(false);
                                        setReviewForm({ name: '', email: '', rating: 5, text: '', photoUrl: '' });
                                    }}
                                    className="flex-1 py-3 bg-cream-200 hover:bg-cream-300 text-black rounded-xl font-bold transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmitReview}
                                    disabled={isSubmittingReview}
                                    className="flex-1 py-3 bg-lavender-400 hover:bg-lavender-500 text-white rounded-xl font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {isSubmittingReview ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Submitting...
                                        </>
                                    ) : (
                                        'Submit Review'
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {reviews.map((review, index) => (
                            <div key={review._id || index} className="bg-white/80 border border-cream-200 p-6 rounded-2xl space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-br from-lavender-400 to-lavender-500 rounded-full flex items-center justify-center text-white font-black text-sm">
                                            {review.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-bold text-black">{review.name}</div>
                                            {review.verified && (
                                                <div className="text-xs text-green-400">✓ Verified Purchase</div>
                                            )}
                                        </div>
                                    </div>
                                    <StarRating rating={review.rating} size="sm" />
                                </div>
                                <p className="text-gray-600 leading-relaxed">{review.text}</p>
                                {/* Review Photo */}
                                {review.photoUrl && (
                                    <div className="pt-2">
                                        <img 
                                            src={review.photoUrl} 
                                            alt={`Photo by ${review.name}`}
                                            className="w-full max-h-48 object-cover rounded-xl border border-cream-300 cursor-pointer hover:opacity-90 transition-opacity"
                                            onClick={() => window.open(review.photoUrl, '_blank')}
                                        />
                                    </div>
                                )}
                                {review.helpfulCount !== undefined && review.helpfulCount > 0 && (
                                    <div className="text-xs text-gray-400">
                                        {review.helpfulCount} people found this helpful
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cart Notification */}
            {showCartNotification && (
                <div className="fixed bottom-6 right-6 bg-green-600 text-black px-6 py-3 rounded-lg shadow-xl animate-in slide-in-from-bottom-2 z-50">
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Added to cart!
                    </div>
                </div>
            )}
        </div>
    );
};