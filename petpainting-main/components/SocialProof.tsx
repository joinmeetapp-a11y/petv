import React, { useEffect, useState } from 'react';

// --- Types ---
export interface Review {
    id: string;
    author: string;
    rating: number;
    date: string;
    content: string;
    avatarUrl?: string;
}

// --- Mock Data ---
const MOCK_REVIEWS: Review[] = [
    {
        id: '1',
        author: "Sarah Jenkins",
        rating: 5,
        date: "2 days ago",
        content: "I'm absolutely in love with how this turned out! The watercolor effect is so realistic, it looks just like a hand-painted masterpiece. Printed it on canvas and everyone asks who the artist is!",
        avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
        id: '2',
        author: "Michael Chen",
        rating: 5,
        date: "1 week ago",
        content: "Best gift I've ever given. My wife cried when she saw our corgi, Bento, as a watercolor painting. The detail is incredible.",
        avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
    },
    {
        id: '3',
        author: "Jessica Alverez",
        rating: 5,
        date: "2 weeks ago",
        content: "Was skeptical at first about an AI generator, but the results speak for themselves. High resolution, beautiful colors, and instant delivery. Highly recommend!",
        avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica"
    },
    {
        id: '4',
        author: "Tom Baker",
        rating: 4,
        date: "3 weeks ago",
        content: "Great quality for the price. I tried a few other services but this one has the best artistic style.",
        avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tom"
    }
];

// --- Star Rating Component ---
export const StarRating: React.FC<{ rating: number, size?: 'sm' | 'md' }> = ({ rating, size = 'md' }) => {
    return (
        <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill={star <= rating ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={`${size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} ${star <= rating ? 'text-yellow-400' : 'text-gray-400'}`}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                </svg>
            ))}
        </div>
    );
};

// --- Cart Notification Component ---
export const CartNotification: React.FC = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Random number between 3 and 12
        setCount(Math.floor(Math.random() * (12 - 3 + 1)) + 3);
    }, []);

    if (count === 0) return null;

    return (
        <div className="flex items-center gap-3 py-3 px-4 bg-lavender-400/10 border border-lavender-400/20 rounded-xl animate-in fade-in slide-in-from-bottom-2 duration-700">
            <div className="relative">
                <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75"></div>
                <div className="relative w-2.5 h-2.5 bg-red-500 rounded-full"></div>
            </div>
            <p className="text-lavender-100 text-sm font-medium">
                <span className="font-bold text-lavender-100">{count} people</span> have this in their cart right now
            </p>
        </div>
    );
};

// --- Review Section Component ---
export const ReviewSection: React.FC = () => {
    return (
        <div className="space-y-8 pt-12 border-t border-cream-200">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-2xl font-display font-bold text-black mb-2">Customer Reviews</h3>
                    <div className="flex items-center gap-2">
                        <StarRating rating={5} />
                        <span className="text-gray-500 text-sm">4.9/5 based on 842 reviews</span>
                    </div>
                </div>
            </div>

            <div className="grid gap-6">
                {MOCK_REVIEWS.map((review) => (
                    <div key={review.id} className="p-6 bg-white rounded-2xl border border-cream-200 hover:border-cream-300 transition-colors">
                        <div className="flex items-start gap-4">
                            <img
                                src={review.avatarUrl}
                                alt={review.author}
                                className="w-10 h-10 rounded-full bg-cream-50"
                            />
                            <div className="space-y-2 flex-1">
                                <div className="flex items-center justify-between">
                                    <h4 className="text-black font-bold">{review.author}</h4>
                                    <span className="text-gray-400 text-xs">{review.date}</span>
                                </div>
                                <StarRating rating={review.rating} size="sm" />
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    "{review.content}"
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full py-3 text-gray-400 hover:text-black text-sm font-bold uppercase tracking-widest transition-colors">
                View All Reviews
            </button>
        </div>
    );
};
