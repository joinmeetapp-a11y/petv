import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useAction } from 'convex/react';
import { api } from '../convex/_generated/api';
import { Id } from '../convex/_generated/dataModel';

// Admin password for security
const ADMIN_PASSWORD = 'Antonio23#';
const ADMIN_SESSION_KEY = 'petpainting_admin_auth';

// AI Generate Button Component
const AIGenerateButton: React.FC<{
  onClick: () => void;
  loading: boolean;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'purple' | 'orange';
}> = ({ onClick, loading, label = 'AI Generate', size = 'md', variant = 'purple' }) => {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };
  
  const variantClasses = {
    purple: 'bg-purple-600 hover:bg-purple-700',
    orange: 'bg-lavender-400 hover:bg-lavender-500'
  };
  
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className={`${sizeClasses[size]} ${variantClasses[variant]} text-black rounded-lg flex items-center gap-1.5 disabled:opacity-50 transition-colors`}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )}
      {label}
    </button>
  );
};

// Media Upload Component with AI Alt Text
const MediaUploadWithAI: React.FC<{
  onMediaAdded: (media: { type: 'image' | 'video'; url: string; altText: string }) => void;
}> = ({ onMediaAdded }) => {
  const [uploading, setUploading] = useState(false);
  const [generatingAlt, setGeneratingAlt] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [altText, setAltText] = useState('');
  
  const generateUploadUrl = useMutation(api.media.generateUploadUrl);
  const saveMediaFile = useMutation(api.media.saveMediaFile);
  const generateContent = useAction(api.grok.generateContent);
  
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploading(true);
    try {
      const isVideo = file.type.startsWith('video/');
      setMediaType(isVideo ? 'video' : 'image');
      
      // Get upload URL
      const uploadUrl = await generateUploadUrl();
      
      // Upload file
      const result = await fetch(uploadUrl, {
        method: 'POST',
        headers: { 'Content-Type': file.type },
        body: file
      });
      
      const { storageId } = await result.json();
      
      // Save and get URL
      const url = await saveMediaFile({ storageId, fileName: file.name });
      setPreviewUrl(url || null);
      
      // Auto-generate alt text for images
      if (!isVideo && url) {
        setGeneratingAlt(true);
        try {
          const generatedAlt = await generateContent({
            contentType: 'altText',
            context: `Pet watercolor art blog image: ${file.name}`
          });
          setAltText(generatedAlt);
        } catch (err) {
          console.error('Failed to generate alt text:', err);
          setAltText('');
        }
        setGeneratingAlt(false);
      }
    } catch (err) {
      console.error('Upload failed:', err);
    }
    setUploading(false);
  };
  
  const handleAdd = () => {
    if (previewUrl) {
      onMediaAdded({ type: mediaType, url: previewUrl, altText });
      setPreviewUrl(null);
      setAltText('');
    }
  };
  
  const regenerateAltText = async () => {
    if (!previewUrl) return;
    setGeneratingAlt(true);
    try {
      const generatedAlt = await generateContent({
        contentType: 'altText',
        context: 'Pet watercolor art blog image'
      });
      setAltText(generatedAlt);
    } catch (err) {
      console.error('Failed to generate alt text:', err);
    }
    setGeneratingAlt(false);
  };
  
  return (
    <div className="border-2 border-dashed border-gray-600 rounded-xl p-4 bg-gray-800/50">
      <div className="text-center">
        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFileSelect}
          className="hidden"
          id="media-upload"
          disabled={uploading}
        />
        <label
          htmlFor="media-upload"
          className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-lavender-400 hover:bg-lavender-500 text-white rounded-lg transition-colors"
        >
          {uploading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Uploading...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Upload Image or Video
            </>
          )}
        </label>
        <p className="text-gray-400 text-sm mt-2">Supports JPG, PNG, GIF, MP4, WebM</p>
      </div>
      
      {previewUrl && (
        <div className="mt-4 space-y-3">
          <div className="relative rounded-lg overflow-hidden bg-gray-900">
            {mediaType === 'video' ? (
              <video src={previewUrl} controls className="max-h-48 mx-auto" />
            ) : (
              <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto object-contain" />
            )}
          </div>
          
          {mediaType === 'image' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-300">Alt Text (SEO)</label>
                <AIGenerateButton
                  onClick={regenerateAltText}
                  loading={generatingAlt}
                  label="Regenerate"
                  size="sm"
                  variant="orange"
                />
              </div>
              <input
                type="text"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="Descriptive alt text for SEO..."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          )}
          
          <button
            onClick={handleAdd}
            className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-black rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add to Blog Post
          </button>
        </div>
      )}
    </div>
  );
};

// Content Block Types
type ContentBlock = {
  id: string;
  type: 'h2' | 'h3' | 'text' | 'image' | 'video';
  content: string;
  altText?: string;
};

// SEO Silo Link Display
const SiloLinksDisplay: React.FC<{
  currentPostId?: Id<"posts">;
  posts: Array<{ _id: Id<"posts">; title: string; slug: string }>;
}> = ({ currentPostId, posts }) => {
  const otherPosts = posts.filter(p => p._id !== currentPostId);
  
  if (otherPosts.length === 0) return null;
  
  return (
    <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-4 border border-blue-700/50">
      <h4 className="text-sm font-semibold text-teal-300 mb-3 flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        SEO Silo Internal Links
      </h4>
      <p className="text-xs text-gray-400 mb-3">
        AI will automatically include these internal links in generated content for better SEO:
      </p>
      <div className="flex flex-wrap gap-2">
        {otherPosts.slice(0, 5).map(post => (
          <span
            key={post._id}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-800/50 rounded-full text-xs text-lavender-100 border border-lavender-400/30"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {post.title}
          </span>
        ))}
        {otherPosts.length > 5 && (
          <span className="text-xs text-gray-500 px-2 py-1">
            +{otherPosts.length - 5} more
          </span>
        )}
      </div>
    </div>
  );
};

export const AdminBlogPage: React.FC = () => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const session = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const posts = useQuery(api.posts.list) || [];
  const createPost = useMutation(api.posts.create);
  const updatePost = useMutation(api.posts.update);
  const deletePost = useMutation(api.posts.remove);
  const generateContent = useAction(api.grok.generateContent);
  const generateFullBlogPost = useAction(api.grok.generateFullBlogPost);
  
  const [editingPost, setEditingPost] = useState<Id<"posts"> | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  
  // Form state
  const [keyword, setKeyword] = useState('');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([]);
  
  // Loading states
  const [generatingPost, setGeneratingPost] = useState(false);
  const [generatingSlug, setGeneratingSlug] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  
  // Generate full blog post from keyword
  const handleGenerateFromKeyword = async () => {
    if (!keyword.trim()) return;
    
    setGeneratingPost(true);
    try {
      // Get related posts for SEO silo linking
      const relatedPosts = posts
        .filter(p => p._id !== editingPost)
        .slice(0, 5)
        .map(p => ({ title: p.title, slug: p.slug }));
      
      const result = await generateFullBlogPost({
        keyword: keyword.trim(),
        relatedPosts
      });
      
      // Parse the generated content
      setTitle(result.title);
      setMetaDescription(result.metaDescription);
      setExcerpt(result.excerpt);
      
      // Convert content blocks
      const blocks: ContentBlock[] = result.contentBlocks.map((block, index) => ({
        id: `block-${Date.now()}-${index}`,
        type: block.type as 'h2' | 'h3' | 'text',
        content: block.content
      }));
      
      setContentBlocks(blocks);
      
      // Generate slug from title
      const generatedSlug = result.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setSlug(generatedSlug);
      
    } catch (err) {
      console.error('Failed to generate blog post:', err);
      alert('Failed to generate blog post. Please try again.');
    }
    setGeneratingPost(false);
  };
  
  // Generate URL slug
  const handleGenerateSlug = async () => {
    if (!title.trim()) return;
    setGeneratingSlug(true);
    try {
      const generated = await generateContent({
        contentType: 'slug',
        context: title
      });
      setSlug(generated);
    } catch (err) {
      console.error('Failed to generate slug:', err);
    }
    setGeneratingSlug(false);
  };
  
  // Add content block
  const addContentBlock = (type: ContentBlock['type']) => {
    const newBlock: ContentBlock = {
      id: `block-${Date.now()}`,
      type,
      content: '',
      altText: type === 'image' ? '' : undefined
    };
    setContentBlocks([...contentBlocks, newBlock]);
  };
  
  // Update content block
  const updateContentBlock = (id: string, updates: Partial<ContentBlock>) => {
    setContentBlocks(blocks =>
      blocks.map(block =>
        block.id === id ? { ...block, ...updates } : block
      )
    );
  };
  
  // Remove content block
  const removeContentBlock = (id: string) => {
    setContentBlocks(blocks => blocks.filter(block => block.id !== id));
  };
  
  // Move content block
  const moveContentBlock = (id: string, direction: 'up' | 'down') => {
    const index = contentBlocks.findIndex(b => b.id === id);
    if (index === -1) return;
    
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= contentBlocks.length) return;
    
    const newBlocks = [...contentBlocks];
    [newBlocks[index], newBlocks[newIndex]] = [newBlocks[newIndex], newBlocks[index]];
    setContentBlocks(newBlocks);
  };
  
  // Handle media added from upload
  const handleMediaAdded = (media: { type: 'image' | 'video'; url: string; altText: string }) => {
    const newBlock: ContentBlock = {
      id: `block-${Date.now()}`,
      type: media.type,
      content: media.url,
      altText: media.altText
    };
    setContentBlocks([...contentBlocks, newBlock]);
  };
  
  // Convert content blocks to HTML
  const blocksToHtml = (blocks: ContentBlock[]): string => {
    return blocks.map(block => {
      switch (block.type) {
        case 'h2':
          return `<h2>${block.content}</h2>`;
        case 'h3':
          return `<h3>${block.content}</h3>`;
        case 'text':
          return `<p>${block.content}</p>`;
        case 'image':
          return `<img src="${block.content}" alt="${block.altText || ''}" />`;
        case 'video':
          return `<video src="${block.content}" controls></video>`;
        default:
          return '';
      }
    }).join('\n');
  };
  
  // Parse HTML to content blocks
  const htmlToBlocks = (html: string): ContentBlock[] => {
    const blocks: ContentBlock[] = [];
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    doc.body.childNodes.forEach((node, index) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element;
        const tag = el.tagName.toLowerCase();
        
        if (tag === 'h2') {
          blocks.push({ id: `block-${index}`, type: 'h2', content: el.textContent || '' });
        } else if (tag === 'h3') {
          blocks.push({ id: `block-${index}`, type: 'h3', content: el.textContent || '' });
        } else if (tag === 'p') {
          blocks.push({ id: `block-${index}`, type: 'text', content: el.textContent || '' });
        } else if (tag === 'img') {
          blocks.push({
            id: `block-${index}`,
            type: 'image',
            content: el.getAttribute('src') || '',
            altText: el.getAttribute('alt') || ''
          });
        } else if (tag === 'video') {
          blocks.push({ id: `block-${index}`, type: 'video', content: el.getAttribute('src') || '' });
        }
      }
    });
    
    return blocks;
  };
  
  // Save post
  const handleSave = async () => {
    if (!title.trim() || !slug.trim()) {
      alert('Title and URL slug are required');
      return;
    }
    
    setSavingPost(true);
    const content = blocksToHtml(contentBlocks);
    
    try {
      if (editingPost) {
        await updatePost({
          id: editingPost,
          title,
          slug,
          content,
          excerpt,
          metaDescription
        });
      } else {
        await createPost({
          title,
          slug,
          content,
          excerpt,
          metaDescription
        });
      }
      
      resetForm();
    } catch (err) {
      console.error('Failed to save post:', err);
      alert('Failed to save post. Please try again.');
    }
    setSavingPost(false);
  };
  
  // Edit existing post
  const handleEdit = (post: typeof posts[0]) => {
    setEditingPost(post._id);
    setIsCreating(true);
    setTitle(post.title);
    setSlug(post.slug);
    setExcerpt(post.excerpt || '');
    setMetaDescription(post.metaDescription || '');
    setContentBlocks(htmlToBlocks(post.content));
    setKeyword('');
  };
  
  // Reset form
  const resetForm = () => {
    setEditingPost(null);
    setIsCreating(false);
    setKeyword('');
    setTitle('');
    setSlug('');
    setExcerpt('');
    setMetaDescription('');
    setContentBlocks([]);
  };
  
  // Delete post
  const handleDelete = async (id: Id<"posts">) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
      await deletePost({ id });
    } catch (err) {
      console.error('Failed to delete post:', err);
    }
  };
  
  // AI generate for individual block
  const [generatingBlockId, setGeneratingBlockId] = useState<string | null>(null);
  
  const generateBlockContent = async (blockId: string, type: 'h2' | 'h3') => {
    const block = contentBlocks.find(b => b.id === blockId);
    if (!block) return;
    
    setGeneratingBlockId(blockId);
    try {
      const generated = await generateContent({
        contentType: type === 'h2' ? 'h2' : 'h3',
        context: title || keyword || 'pet watercolor art'
      });
      updateContentBlock(blockId, { content: generated });
    } catch (err) {
      console.error('Failed to generate content:', err);
    }
    setGeneratingBlockId(null);
  };
  
  const generateBlockAltText = async (blockId: string) => {
    setGeneratingBlockId(blockId);
    try {
      const generated = await generateContent({
        contentType: 'altText',
        context: title || 'pet watercolor art blog image'
      });
      updateContentBlock(blockId, { altText: generated });
    } catch (err) {
      console.error('Failed to generate alt text:', err);
    }
    setGeneratingBlockId(null);
  };
  
  if (isCreating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-black">
              {editingPost ? 'Edit Blog Post' : 'Create Blog Post'}
            </h1>
            <button
              onClick={resetForm}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              ← Back to List
            </button>
          </div>
          
          {/* Keyword Generator Section */}
          <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 rounded-2xl p-6 mb-6 border border-purple-500/30">
            <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              AI Blog Generator
            </h2>
            <p className="text-gray-300 text-sm mb-4">
              Enter a keyword and let AI write an SEO-optimized, plagiarism-free blog post with proper heading structure (H1, H2, H3) and internal links.
            </p>
            
            <div className="flex gap-3">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Enter target keyword (e.g., 'watercolor pet portraits')"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <AIGenerateButton
                onClick={handleGenerateFromKeyword}
                loading={generatingPost}
                label="Generate Post"
                size="lg"
                variant="purple"
              />
            </div>
            
            {/* SEO Silo Links */}
            <div className="mt-4">
              <SiloLinksDisplay currentPostId={editingPost || undefined} posts={posts} />
            </div>
          </div>
          
          {/* Form Fields */}
          <div className="bg-gray-800/50 rounded-2xl p-6 space-y-6 border border-gray-700">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Post Title (H1)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter post title..."
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            {/* URL Slug */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-300">URL Slug</label>
                <AIGenerateButton
                  onClick={handleGenerateSlug}
                  loading={generatingSlug}
                  label="Generate URL"
                  size="sm"
                  variant="orange"
                />
              </div>
              <div className="flex items-center">
                <span className="px-3 py-3 bg-gray-900 border border-gray-600 border-r-0 rounded-l-xl text-gray-400 text-sm">
                  /blog/
                </span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                  placeholder="url-friendly-slug"
                  className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-r-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            
            {/* Meta Description */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Meta Description (SEO)
              </label>
              <textarea
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="SEO meta description (150-160 characters)..."
                rows={2}
                maxLength={160}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">{metaDescription.length}/160 characters</p>
            </div>
            
            {/* Excerpt */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Excerpt
              </label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short excerpt for previews..."
                rows={2}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>
            
            {/* Media Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Add Media
              </label>
              <MediaUploadWithAI onMediaAdded={handleMediaAdded} />
            </div>
            
            {/* Content Blocks */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-gray-300">Content Blocks</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => addContentBlock('h2')}
                    className="px-3 py-1.5 bg-lavender-400 hover:bg-lavender-500 text-white text-xs rounded-lg transition-colors"
                  >
                    + H2
                  </button>
                  <button
                    onClick={() => addContentBlock('h3')}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-black text-xs rounded-lg transition-colors"
                  >
                    + H3
                  </button>
                  <button
                    onClick={() => addContentBlock('text')}
                    className="px-3 py-1.5 bg-gray-600 hover:bg-gray-500 text-black text-xs rounded-lg transition-colors"
                  >
                    + Text
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                {contentBlocks.map((block, index) => (
                  <div
                    key={block.id}
                    className="bg-gray-700/50 rounded-xl p-4 border border-gray-600"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        block.type === 'h2' ? 'bg-lavender-400 text-white' :
                        block.type === 'h3' ? 'bg-indigo-600 text-black' :
                        block.type === 'image' ? 'bg-green-600 text-black' :
                        block.type === 'video' ? 'bg-red-600 text-black' :
                        'bg-gray-500 text-black'
                      }`}>
                        {block.type.toUpperCase()}
                      </span>
                      <div className="flex items-center gap-1">
                        {(block.type === 'h2' || block.type === 'h3') && (
                          <AIGenerateButton
                            onClick={() => generateBlockContent(block.id, block.type as 'h2' | 'h3')}
                            loading={generatingBlockId === block.id}
                            label=""
                            size="sm"
                            variant="orange"
                          />
                        )}
                        {block.type === 'image' && (
                          <AIGenerateButton
                            onClick={() => generateBlockAltText(block.id)}
                            loading={generatingBlockId === block.id}
                            label="Alt"
                            size="sm"
                            variant="orange"
                          />
                        )}
                        <button
                          onClick={() => moveContentBlock(block.id, 'up')}
                          disabled={index === 0}
                          className="p-1.5 text-gray-400 hover:text-black disabled:opacity-30"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                        </button>
                        <button
                          onClick={() => moveContentBlock(block.id, 'down')}
                          disabled={index === contentBlocks.length - 1}
                          className="p-1.5 text-gray-400 hover:text-black disabled:opacity-30"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={() => removeContentBlock(block.id)}
                          className="p-1.5 text-red-400 hover:text-red-300"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    
                    {(block.type === 'image' || block.type === 'video') ? (
                      <div className="space-y-2">
                        {block.type === 'video' ? (
                          <video src={block.content} controls className="max-h-32 rounded-lg" />
                        ) : (
                          <img src={block.content} alt={block.altText} className="max-h-32 rounded-lg object-contain" />
                        )}
                        {block.type === 'image' && (
                          <input
                            type="text"
                            value={block.altText || ''}
                            onChange={(e) => updateContentBlock(block.id, { altText: e.target.value })}
                            placeholder="Alt text for SEO..."
                            className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-black text-sm placeholder-gray-400"
                          />
                        )}
                      </div>
                    ) : (
                      <textarea
                        value={block.content}
                        onChange={(e) => updateContentBlock(block.id, { content: e.target.value })}
                        placeholder={`Enter ${block.type} content...`}
                        rows={block.type === 'text' ? 4 : 2}
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-black placeholder-gray-400 resize-none"
                      />
                    )}
                  </div>
                ))}
                
                {contentBlocks.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p>No content blocks yet.</p>
                    <p className="text-sm mt-1">Use AI Generator above or add blocks manually.</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Save Button */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
              <button
                onClick={resetForm}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-black rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={savingPost || !title.trim() || !slug.trim()}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-black rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {savingPost ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {editingPost ? 'Update Post' : 'Publish Post'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6 animate-in fade-in duration-700">
        <div className="bg-white border border-cream-200 p-10 rounded-[2.5rem] shadow-2xl max-w-md w-full space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <div className="text-center space-y-2 relative z-10">
            <span className="px-4 py-1.5 bg-purple-950/50 text-purple-400 border border-purple-800/30 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              Restricted Area
            </span>
            <h1 className="text-3xl font-display font-black text-black">Blog Studio</h1>
            <p className="text-gray-400 font-medium">Please verify your identity to access the content archives.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter Studio Key..."
                className={`w-full bg-cream-100 border ${authError ? 'border-red-500/50 focus:border-red-500' : 'border-cream-200 focus:border-purple-500'} px-6 py-4 rounded-2xl text-black outline-none transition-all placeholder:text-gray-400 font-medium`}
                autoFocus
              />
              {authError && (
                <p className="text-red-400 text-xs font-bold px-2 animate-in slide-in-from-left-2">Invalid access key provided.</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest hover:bg-purple-500 hover:text-black transition-all shadow-lg shadow-white/5 active:scale-95"
            >
              Access Studio
            </button>
          </form>
        </div>
      </div>
    );
  }
  
  // Post List View
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-black">Blog Studio</h1>
            <p className="text-gray-400 mt-1">Create SEO-optimized blog posts with AI</p>
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-black rounded-xl transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            New Post
          </button>
        </div>
        
        {/* Posts Grid */}
        {posts.length === 0 ? (
          <div className="text-center py-16 bg-gray-800/30 rounded-2xl border border-gray-700">
            <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No blog posts yet</h3>
            <p className="text-gray-500 mb-6">Create your first SEO-optimized blog post with AI assistance</p>
            <button
              onClick={() => setIsCreating(true)}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-black rounded-xl transition-colors"
            >
              Create First Post
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            {posts.map(post => (
              <div
                key={post._id}
                className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-black mb-1">{post.title}</h3>
                    <p className="text-sm text-purple-400 mb-2">/blog/{post.slug}</p>
                    {post.excerpt && (
                      <p className="text-gray-400 text-sm line-clamp-2">{post.excerpt}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      Created: {new Date(post._creationTime).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(post)}
                      className="p-2 bg-lavender-400 hover:bg-lavender-500 text-white rounded-lg transition-colors"
                      title="Edit"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="p-2 bg-red-600 hover:bg-red-700 text-black rounded-lg transition-colors"
                      title="Delete"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBlogPage;
