import React, { useState, useEffect } from "react";
import { useQuery, useAction } from "convex/react";
import { api } from "../convex/_generated/api";
import { CartNotification, ReviewSection, StarRating } from "./SocialProof";
import { Id } from "../convex/_generated/dataModel";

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

interface ProductPageProps {
    itemId: string;
    type: 'single' | 'bundle';
    onBack: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({ itemId, type, onBack }) => {
    const [isOwned, setIsOwned] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [view, setView] = useState<'studio' | 'lifestyle'>('lifestyle');
    const [showCartNotification, setShowCartNotification] = useState(false);
    const [reviews] = useState(() => generateReviews(itemId));
    const [socialProof] = useState(() => generateSocialProof());
    const [viewingCount, setViewingCount] = useState(socialProof.viewing);
    const getCheckoutSettings = useAction(api.paddle.getCheckoutSettings);
    const [paddleReady, setPaddleReady] = useState(false);
    const [checkoutSettings, setCheckoutSettings] = useState<{
        clientToken: string;
        priceIds: { single: string; fresh: string; bundle: string };
    } | null>(null);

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
    const item = useQuery(api.products.getProduct, type === 'single' ? { idOrSlug: itemId } : "skip");
    const bundle = useQuery(api.bundles.getById, type === 'bundle' ? { id: itemId as Id<"bundles"> } : "skip");

    // Determine loading/not-found state
    const isLoading = (type === 'single' && item === undefined) || (type === 'bundle' && bundle === undefined);
    const isNotFound = (type === 'single' && item === null) || (type === 'bundle' && bundle === null);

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

    const title = type === 'single' ? item?.name : bundle?.title;
    const image = type === 'single' ? item?.url : ''; // For bundle, show collage?
    const price = type === 'single' ? `$${item?.price || '13'}` : '$29';
    const altText = type === 'single' ? (item?.altText || `Portrait of ${item?.name}`) : `Bundle: ${bundle?.title}`;
    const description = type === 'single'
        ? (item?.metaDescription || `Buy a custom watercolor portrait of ${item?.name}. High-quality digital art from your photo.`)
        : (bundle?.description || 'Exclusive pet portrait bundle.');

    useEffect(() => {
        if (title) {
            document.title = `${title} | Custom Watercolor Pet Portrait`;
        }

        // Update Meta Description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && description) {
            metaDesc.setAttribute('content', description);
        }
    }, [title, description]);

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
                : checkoutSettings.priceIds.bundle;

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
        } catch (err) {
            console.error("Failed to create checkout:", err);
            alert("Payment system error. Please try again later.");
        } finally {
            setIsProcessing(false);
        }
    };

    // Living room mockup component
    const LivingRoomMockup = () => (
        <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl overflow-hidden shadow-2xl">
            {/* Room background */}
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-100 to-neutral-200">
                {/* Wall texture */}
                <div className="absolute inset-0 opacity-30" style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0)`,
                    backgroundSize: '20px 20px'
                }}></div>
            </div>
            
            {/* Furniture silhouettes */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-neutral-800/20 to-transparent"></div>
            <div className="absolute bottom-0 left-1/4 w-1/2 h-1/4 bg-neutral-700/30 rounded-t-lg"></div>
            <div className="absolute bottom-0 right-1/6 w-1/5 h-1/3 bg-neutral-600/25 rounded-t-sm"></div>
            
            {/* Wall frame */}
            <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-64 h-64 max-w-[40%] max-h-[40%]">
                {/* Frame shadow */}
                <div className="absolute inset-0 bg-black/20 blur-md translate-x-1 translate-y-1"></div>
                
                {/* Gold frame */}
                <div className="relative w-full h-full bg-gradient-to-br from-yellow-600 via-yellow-500 to-yellow-700 p-3 rounded-sm shadow-xl">
                    <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-yellow-600 p-1">
                        {/* Inner frame */}
                        <div className="w-full h-full bg-white p-2 shadow-inner">
                            {/* The artwork */}
                            <div className="w-full h-full bg-white rounded-sm overflow-hidden relative">
                                <img 
                                    src={image} 
                                    alt={altText}
                                    className="w-full h-full object-cover mix-blend-multiply"
                                />
                                {/* Matting effect */}
                                <div className="absolute inset-0 border-8 border-white pointer-events-none"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Lighting effects */}
            <div className="absolute top-0 left-1/3 w-1/3 h-1/3 bg-gradient-radial from-yellow-200/40 via-transparent to-transparent blur-xl"></div>
            <div className="absolute top-1/4 right-1/4 w-1/4 h-1/4 bg-gradient-radial from-blue-200/30 via-transparent to-transparent blur-lg"></div>
        </div>
    );

    const handleDownload = async (url: string, name: string, ratio: number = 1) => {
        // ... (Download Logic similar to ResultDisplay but with resizing)
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = url;
        await new Promise((resolve) => { img.onload = resolve; });

        // Target 2K width
        const width = 2048;
        const height = 2048 * ratio; // 1:1 = 2048, 4:5 = 2560, etc.

        canvas.width = width;
        canvas.height = height;

        // Fill & Draw
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);

        // If ratio is not 1:1, we center the image or crop.
        // For this simple version, we'll center-fit.

        // Draw logic...
        // Center image in canvas
        const scale = Math.min(width / img.width, height / img.height);
        const x = (width / 2) - (img.width / 2) * scale;
        const y = (height / 2) - (img.height / 2) * scale;

        ctx.globalCompositeOperation = 'multiply';
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        ctx.globalCompositeOperation = 'source-over';

        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `PetPainting-${name}.png`;
        link.click();
    };

    if (isLoading) {
        return <div className="p-20 text-center text-black">Loading Masterpiece...</div>;
    }

    if (isNotFound) {
        return (
            <div className="p-20 text-center text-black space-y-4">
                <h2 className="text-3xl font-display font-black">Portrait Not Found</h2>
                <p className="text-gray-500">We couldn't locate artwork with ID: <span className="font-mono text-orange-500">{itemId}</span></p>
                <button onClick={onBack} className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-black">Return to Gallery</button>
            </div>
        );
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
                        {/* View Toggle */}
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

                        {/* Main Visual */}
                        {view === 'lifestyle' ? (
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
                                    <img src={image} alt={altText} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                                    {!isOwned && (
                                        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                                            <div className="bg-white/40 backdrop-blur-sm p-6 rounded-full border border-white/20">
                                                <span className="text-black font-black text-xl uppercase tracking-widest">Preview Mode</span>
                                            </div>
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
                                <span className="px-3 py-1 bg-orange-950/50 text-orange-400 border border-orange-800/30 rounded-full text-xs font-black uppercase tracking-widest">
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
                            <p className="text-xl text-gray-600 leading-relaxed">
                                Museum-quality watercolor portrait capturing every detail with timeless artistry
                            </p>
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
                                <span className="font-bold text-sm">Free worldwide shipping included</span>
                            </div>
                        </div>

                        {/* Buy Button */}
                        <button
                            onClick={handleBuy}
                            disabled={isProcessing}
                            className="w-full py-6 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-black text-xl uppercase tracking-widest rounded-2xl shadow-xl shadow-orange-500/25 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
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
                                    🚚
                                </div>
                                <div className="text-xs text-gray-500">Free Shipping</div>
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
                            <StarRating rating={4.9} size="lg" />
                            <span className="text-gray-600 text-lg ml-3">4.9 out of 5 stars ({socialProof.purchased} reviews)</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {reviews.map((review, index) => (
                            <div key={index} className="bg-white/80 border border-cream-200 p-6 rounded-2xl space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-black text-sm">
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
                                <div className="text-xs text-gray-400">
                                    {review.helpfulCount} people found this helpful
                                </div>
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
                                ) : (
                                    <div className="grid grid-cols-2 gap-4">
                                        {bundle?.resolvedItems.slice(0, 4).map((item: any, i: number) => (
                                            <div key={i} className="canvas-frame shadow-lg overflow-hidden relative">
                                                <div className="frame-bevel"></div>
                                                <div className="canvas-inner bg-white aspect-square relative flex items-center justify-center">
                                                    <img
                                                        src={item.url}
                                                        alt={item.name}
                                                        className="max-w-full max-h-full object-contain mix-blend-multiply"
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-500 border border-cream-200">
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
                                    <div className="w-full h-full bg-white shadow-inner flex items-center justify-center relative">
                                        <img
                                            src={image}
                                            className="max-w-full max-h-full object-contain mix-blend-multiply"
                                            alt="Mocckup Overlay"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent pointer-events-none"></div>
                                    </div>
                                </div>
                                {!isOwned && (
                                    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none bg-black/10">
                                        <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                                            <span className="text-black font-black text-xs uppercase tracking-[0.2em]">Lifestyle Preview</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="flex bg-white/80 p-1.5 rounded-2xl border border-cream-200 w-fit mx-auto">
                            <button
                                onClick={() => setView('studio')}
                                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${view === 'studio' ? 'bg-orange-500 text-black shadow-lg' : 'text-gray-400 hover:text-black'}`}
                            >
                                Studio View
                            </button>
                            <button
                                onClick={() => setView('lifestyle')}
                                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${view === 'lifestyle' ? 'bg-orange-500 text-black shadow-lg' : 'text-gray-400 hover:text-black'}`}
                            >
                                Lifestyle View
                            </button>
                        </div>
                    </div>

                    {/* Sales / Action Section */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <StarRating rating={5} size="sm" />
                                <span className="text-orange-500 font-bold text-xs uppercase tracking-widest">Top Rated</span>
                            </div>
                            <span className="text-orange-500 font-bold uppercase tracking-widest">Heritage Collection</span>
                            <h1 className="text-5xl font-display font-black text-black">{title}</h1>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                {type === 'single'
                                    ? "A stunning digital watercolor reproduction, hand-tuned by our neural engine. Perfect for printing on canvas or fine art paper."
                                    : bundle?.description}
                            </p>
                        </div>

                        {!isOwned ? (
                            <div className="p-8 bg-white rounded-[2rem] border border-cream-200 space-y-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-3xl text-black font-display font-black">{price}</span>
                                    <span className="text-green-500 text-sm font-bold uppercase tracking-widest">Instant Delivery</span>
                                </div>
                                <button
                                    onClick={handleBuy}
                                    disabled={isProcessing}
                                    className="w-full py-4 bg-orange-500 text-black font-black uppercase tracking-widest rounded-xl hover:bg-orange-600 transition-all shadow-lg active:scale-95"
                                >
                                    {isProcessing ? 'Processing...' : 'Purchase Masterpiece'}
                                </button>
                                <CartNotification />
                                <p className="text-xs text-center text-gray-400">Secure transaction. 100% Satisfaction Guarantee.</p>
                            </div>
                        ) : (
                            <div className="p-8 bg-green-900/20 rounded-[2rem] border border-green-900/50 space-y-6">
                                <div className="flex items-center gap-4 text-green-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" /></svg>
                                    <h3 className="text-2xl font-display font-bold">You Own This Art</h3>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-black font-bold uppercase tracking-widest text-sm">Download Options</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { label: 'Square (1:1)', ratio: 1 },
                                            { label: 'Portrait (4:5)', ratio: 1.25 },
                                            { label: 'Classic (2:3)', ratio: 1.5 },
                                            { label: 'Landscape (16:9)', ratio: 0.5625 }
                                        ].map(opt => (
                                            <button
                                                key={opt.label}
                                                onClick={() => type === 'single' ? handleDownload(item!.url, item!.name, opt.ratio) : null}
                                                className="px-4 py-3 bg-cream-50 text-black text-xs font-bold rounded-lg hover:bg-cream-200 transition-colors border border-cream-300 hover:border-orange-500/50"
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Reviews - Mobile: below content, Desktop: below sales column but part of grid flow or separate? 
                        Let's keep it in the flow of the right column for now. 
                    */}
                    <div className="lg:col-span-2 pt-16">
                        <ReviewSection />
                    </div>

                </div>
            </div>
        </div>

    );
};
