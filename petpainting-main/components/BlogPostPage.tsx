import React, { useEffect } from 'react';
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

interface BlogPostPageProps {
    slug: string;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ slug }) => {
    const post = useQuery(api.posts.getBySlug, { slug });
    const allPosts = useQuery(api.posts.list, { status: "published" });

    useEffect(() => {
        if (post) {
            document.title = `${post.title} | Pet Painting Store`;
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) {
                try {
                    const content = JSON.parse(post.content);
                    const excerpt = content.find((b: any) => b.type === 'text')?.value.substring(0, 160) || post.title;
                    metaDesc.setAttribute('content', excerpt);
                } catch (e) { }
            }
        }
    }, [post]);

    if (post === undefined) return null;
    if (post === null) return (
        <div className="max-w-4xl mx-auto py-40 text-center">
            <h1 className="text-4xl font-display font-black text-black mb-8">Post Not Found</h1>
            <a href="/blog" className="text-lavender-400 font-bold hover:underline">Back to Journal</a>
        </div>
    );

    let blocks = [];
    try {
        blocks = JSON.parse(post.content);
    } catch (e) { }

    // SEO Silo: Get related posts (excluding current)
    const relatedPosts = allPosts?.filter(p => p.id !== post.id).slice(0, 3) || [];

    const renderContent = (text: string) => {
        // Handle links in text: [text](url)
        const parts = text.split(/(\[.*?\]\(.*?\))/g);
        return parts.map((part, i) => {
            const match = part.match(/\[(.*?)\]\((.*?)\)/);
            if (match) {
                return (
                    <a key={i} href={match[2]} className="text-lavender-400 hover:text-lavender-200 underline font-bold transition-colors">
                        {match[1]}
                    </a>
                );
            }
            return part;
        });
    };

    return (
        <article className="max-w-4xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-16 space-y-8">
                <a href="/blog" className="inline-flex items-center gap-2 text-gray-400 hover:text-lavender-400 font-bold uppercase text-[10px] tracking-widest transition-colors mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                    Back to Journal
                </a>
                <h1 className="text-4xl md:text-7xl font-display font-black text-black tracking-tight leading-tight">
                    {post.title}
                </h1>
                <div className="aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-cream-200 shadow-2xl">
                    <img src={post.featuredImageUrl} alt={post.featuredImageAlt} className="w-full h-full object-cover" />
                </div>
            </header>

            <div className="prose prose-invert prose-lg max-w-none text-gray-600 font-medium leading-relaxed space-y-12 mb-24">
                {blocks.map((block: any, i: number) => {
                    switch (block.type) {
                        case 'h1': return <h1 key={i} className="text-4xl font-display font-black text-black">{block.value}</h1>;
                        case 'h2': return <h2 key={i} className="text-3xl font-display font-bold text-black pt-8 border-t border-cream-200">{block.value}</h2>;
                        case 'h3': return <h3 key={i} className="text-2xl font-display font-bold text-black">{block.value}</h3>;
                        case 'text': return <p key={i} className="whitespace-pre-wrap">{renderContent(block.value)}</p>;
                        case 'image': return (
                            <figure key={i} className="my-16">
                                <img src={block.value} alt={block.alt || post.title} className="rounded-[2.5rem] border border-cream-200 shadow-xl w-full" />
                                {block.alt && <figcaption className="text-center text-sm text-gray-400 mt-4 italic">{block.alt}</figcaption>}
                            </figure>
                        );
                        case 'video':
                            const isYoutube = block.value.includes('youtube.com') || block.value.includes('youtu.be');
                            return (
                                <div key={i} className="aspect-video w-full rounded-[2.5rem] overflow-hidden border border-cream-200 shadow-xl my-16">
                                    <iframe
                                        src={isYoutube ? block.value.replace('watch?v=', 'embed/') : block.value}
                                        className="w-full h-full"
                                        allowFullScreen
                                    />
                                </div>
                            );
                        default: return null;
                    }
                })}
            </div>

            {/* SEO Silo Section */}
            {relatedPosts.length > 0 && (
                <section className="pt-24 border-t border-cream-200">
                    <h3 className="text-3xl font-display font-black text-black mb-12">Continue Your Journey</h3>
                    <div className="grid md:grid-cols-2 gap-8">
                        {relatedPosts.map((p, i) => (
                            <a
                                key={p.id}
                                href={`/blog/${p.slug}`}
                                className="group flex flex-col bg-white p-8 rounded-[2.5rem] border border-cream-200 hover:border-lavender-400/50 transition-all"
                            >
                                <h4 className="text-xl font-display font-bold text-black group-hover:text-lavender-400 transition-colors mb-2">{p.title}</h4>
                                <div className="text-lavender-400 font-bold uppercase text-[10px] tracking-widest flex items-center gap-2">
                                    Read Story <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
                                </div>
                            </a>
                        ))}
                    </div>
                </section>
            )}
        </article>
    );
};
