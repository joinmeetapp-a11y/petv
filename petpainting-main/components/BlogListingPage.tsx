import React from 'react';
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

export const BlogListingPage = () => {
    const posts = useQuery(api.posts.list, { status: "published" });
    const [showHint, setShowHint] = React.useState(false);

    React.useEffect(() => {
        console.log('[BlogListingPage] Mounted');
        const timer = setTimeout(() => setShowHint(true), 5000);
        return () => clearTimeout(timer);
    }, []);

    if (posts === undefined) {
        return (
            <div className="max-w-7xl mx-auto px-6 py-40 text-center">
                <div className="animate-pulse space-y-8">
                    <div className="h-12 w-64 bg-cream-50 rounded-full mx-auto opacity-50"></div>
                    <div className="h-24 w-full max-w-2xl bg-cream-50 rounded-[2rem] mx-auto opacity-30"></div>
                </div>
                {showHint && (
                    <div className="mt-12 text-lavender-400 font-bold animate-bounce">
                        Still loading? Ensure you have run `npx convex deploy`
                        to update your production backend with the new blog table.
                    </div>
                )}
            </div>
        );
    }

    const getExcerpt = (contentStr: string) => {
        try {
            const content = JSON.parse(contentStr);
            const textBlock = content.find((b: any) => b.type === 'text');
            if (textBlock) {
                return textBlock.value.substring(0, 150) + '...';
            }
        } catch (e) { }
        return "Discover our latest insights into heritage pet portraiture and watercolor art.";
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <span className="px-4 py-1.5 bg-lavender-100/50 text-lavender-200 border border-lavender-200/30 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                    The Heritage Journal
                </span>
                <h1 className="text-4xl md:text-7xl font-display font-black text-black tracking-tight leading-tight">
                    Stories of <span className="text-lavender-400">Art & Connection</span>
                </h1>
                <p className="text-lg text-gray-500 font-medium">
                    Exploring the timeless bond between humans and their companions through the lens of classical watercolor.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts?.map((post, i) => (
                    <a
                        key={post.id}
                        href={`/blog/${post.slug}`}
                        className="group flex flex-col bg-white rounded-[2.5rem] border border-cream-200 overflow-hidden hover:border-lavender-400/50 hover:shadow-2xl hover:shadow-lavender-400/10 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
                        style={{ animationDelay: `${i * 100}ms` }}
                    >
                        <div className="aspect-[16/9] overflow-hidden relative">
                            <img
                                src={post.featuredImageUrl}
                                alt={post.featuredImageAlt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <div className="p-10 flex-1 flex flex-col">
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-black mb-4 group-hover:text-lavender-400 transition-colors">
                                {post.title}
                            </h2>
                            <p className="text-gray-500 font-medium leading-relaxed mb-8 flex-1">
                                {getExcerpt(post.content)}
                            </p>
                            <div className="flex items-center gap-2 text-lavender-400 font-bold uppercase text-[10px] tracking-widest">
                                Read Story
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                </svg>
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            {posts?.length === 0 && (
                <div className="text-center py-40 bg-white border-2 border-dashed border-cream-200 rounded-[3rem]">
                    <p className="text-gray-400 font-bold text-xl italic">The journal is currently quiet. Check back soon for new stories.</p>
                </div>
            )}
        </div>
    );
};
