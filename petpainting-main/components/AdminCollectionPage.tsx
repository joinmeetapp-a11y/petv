import { ManagedGalleryItem, BundleItem } from '../types';
import { useQuery, useMutation, useAction } from "convex/react";
import { api } from "../convex/_generated/api";
import React, { useState, useRef, useEffect } from 'react';
import { Id } from "../convex/_generated/dataModel";

// Admin password for security
const ADMIN_PASSWORD = 'Antonio23#';
const ADMIN_SESSION_KEY = 'petpainting_admin_auth';

// AI Generate Button Component
const AIGenerateButton: React.FC<{
  onClick: () => void;
  isLoading: boolean;
  label?: string;
}> = ({ onClick, isLoading, label = "AI" }) => (
  <button
    onClick={onClick}
    disabled={isLoading}
    className="px-2 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border border-purple-500/30 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all disabled:opacity-50 flex items-center gap-1"
    title="Generate with AI"
  >
    {isLoading ? (
      <div className="w-3 h-3 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
    ) : (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    )}
    {label}
  </button>
);

// Star Rating Input Component
const StarRatingInput: React.FC<{
  rating: number;
  onChange: (rating: number) => void;
}> = ({ rating, onChange }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        onClick={() => onChange(star)}
        className={`text-2xl transition-colors ${star <= rating ? 'text-teal-300' : 'text-gray-400'} hover:text-yellow-300`}
      >
        ★
      </button>
    ))}
  </div>
);

export const AdminCollectionPage: React.FC = () => {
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

  // Convex Data
  const items = useQuery(api.products.get) || [];
  const bundles = useQuery(api.bundles.get) || [];
  const allReviews = useQuery(api.reviews.getAll) || [];
  const allBundleReviews = useQuery(api.reviews.getAllBundleReviews) || [];

  // Convex Mutations
  const addProduct = useMutation(api.products.add);
  const updateProduct = useMutation(api.products.update);
  const removeProduct = useMutation(api.products.remove);
  const addBundle = useMutation(api.bundles.add);
  const updateBundle = useMutation(api.bundles.update);
  const removeBundle = useMutation(api.bundles.remove);
  const generateContent = useAction(api.grok.generateContent);
  const generateProductContent = useAction(api.grok.generateProductContent);
  const generateReviews = useAction(api.grok.generateReviews);
  const generateBundleReviews = useAction(api.grok.generateBundleReviews);
  
  // Review mutations
  const createReview = useMutation(api.reviews.create);
  const approveReview = useMutation(api.reviews.approve);
  const rejectReview = useMutation(api.reviews.reject);
  const deleteReview = useMutation(api.reviews.remove);
  const updateReview = useMutation(api.reviews.update);
  const createBundleReview = useMutation(api.reviews.createBundleReview);
  const deleteBundleReview = useMutation(api.reviews.removeBundleReview);
  
  // Media upload for review photos
  const generateUploadUrl = useMutation(api.media.generateUploadUrl);
  const getStorageUrl = useMutation(api.media.getStorageUrl);
  const generateFromTitle = useAction(api.grok.generateFromTitle);

  const [isUploading, setIsUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const [isGeneratingForId, setIsGeneratingForId] = useState<string | null>(null);
  const [isBulkGenerating, setIsBulkGenerating] = useState(false);
  const [bulkGenerateProgress, setBulkGenerateProgress] = useState({ current: 0, total: 0 });
  const [isGeneratingReviews, setIsGeneratingReviews] = useState(false);
  const [isGeneratingBundleReviews, setIsGeneratingBundleReviews] = useState(false);
  const [reviewGenerateProductId, setReviewGenerateProductId] = useState<string | null>(null);
  const [reviewGenerateBundleId, setReviewGenerateBundleId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'upload' | 'manage' | 'bundles' | 'reviews'>('upload');
  const [editingBundleId, setEditingBundleId] = useState<string | null>(null);
  const [editBundleData, setEditBundleData] = useState<{ title: string; description: string; price: string }>({ title: '', description: '', price: '' });
  const [editData, setEditData] = useState<Partial<ManagedGalleryItem>>({});
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showBundleModal, setShowBundleModal] = useState(false);
  const [newBundle, setNewBundle] = useState({ title: '', description: '', price: '29' });
  const [newProduct, setNewProduct] = useState({ 
    name: '', 
    animal: '', 
    style: 'Heritage Watercolor', 
    price: '13', 
    slug: '', 
    altText: '',
    metaDescription: '',
    description: '',
    imageFile: null as File | null
  });
  
  // Review management state
  const [showReviewsPanel, setShowReviewsPanel] = useState(false);
  const [showBundleCreator, setShowBundleCreator] = useState(false);
  const [showCreateReview, setShowCreateReview] = useState(false);
  const [selectedProductForReview, setSelectedProductForReview] = useState<string | null>(null);
  const [showCreateReviewModal, setShowCreateReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({
    productId: '' as string,
    name: '',
    rating: 5,
    text: '',
    verified: true,
    photoUrl: ''
  });
  const [isUploadingReviewPhoto, setIsUploadingReviewPhoto] = useState(false);

  const singleFileInputRef = useRef<HTMLInputElement>(null);

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  const createBundle = async () => {
    if (selectedIds.size === 0) return;
    await addBundle({
      title: newBundle.title || 'Studio Bundle',
      description: newBundle.description || 'A curated collection.',
      price: `$${newBundle.price}`,
      items: Array.from(selectedIds)
    });
    setShowBundleModal(false);
    setSelectedIds(new Set());
    setNewBundle({ title: '', description: '', price: '29' });
  };
  
  // Review management functions
  const handleCreateReview = async () => {
    if (!newReview.productId || !newReview.name.trim() || !newReview.text.trim()) {
      alert('Please fill in all required fields');
      return;
    }
    
    try {
      await createReview({
        productId: newReview.productId as Id<"products">,
        name: newReview.name.trim(),
        rating: newReview.rating,
        text: newReview.text.trim(),
        verified: newReview.verified,
        photoUrl: newReview.photoUrl || undefined
      });
      
      setNewReview({ productId: '', name: '', rating: 5, text: '', verified: true, photoUrl: '' });
      setShowCreateReviewModal(false);
      alert('Review created successfully!');
    } catch (err) {
      console.error('Failed to create review:', err);
      alert('Failed to create review');
    }
  };
  
  // Handle photo upload for admin review
  const handleAdminReviewPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be less than 5MB');
      return;
    }
    
    setIsUploadingReviewPhoto(true);
    try {
      const uploadUrl = await generateUploadUrl();
      const result = await fetch(uploadUrl, {
        method: 'POST',
        headers: { 'Content-Type': file.type },
        body: file
      });
      const { storageId } = await result.json();
      const publicUrl = await getStorageUrl({ storageId });
      
      if (publicUrl) {
        setNewReview({ ...newReview, photoUrl: publicUrl });
      }
    } catch (err) {
      console.error('Failed to upload photo:', err);
      alert('Failed to upload photo');
    }
    setIsUploadingReviewPhoto(false);
  };
  
  const handleToggleReviewsEnabled = async (productId: string, currentValue: boolean | undefined) => {
    await updateProduct({
      id: productId,
      updates: { reviewsEnabled: !(currentValue ?? true) }
    });
  };
  
  const getProductReviews = (productId: string) => {
    return allReviews.filter(r => r.productId === productId);
  };

  // Handle AI review generation
  const handleGenerateReviews = async (productId: string, count: number = 3) => {
    const product = items.find(p => p._id === productId);
    if (!product) {
      alert('Product not found');
      return;
    }

    setIsGeneratingReviews(true);
    setReviewGenerateProductId(productId);

    try {
      const generatedReviews = await generateReviews({
        productName: product.name,
        animal: product.animal || 'Pet',
        style: product.style || 'Watercolor',
        count: count
      });

      // Create each generated review
      for (const review of generatedReviews) {
        await createReview({
          productId: productId as Id<"products">,
          name: review.name,
          rating: review.rating,
          text: review.text,
          verified: true // AI reviews are marked as verified
        });
      }

      alert(`✅ Successfully generated ${generatedReviews.length} reviews!`);
    } catch (err) {
      console.error('Failed to generate reviews:', err);
      alert('Failed to generate reviews. Please try again.');
    }

    setIsGeneratingReviews(false);
    setReviewGenerateProductId(null);
  };

  // Handle AI bundle review generation
  const handleGenerateBundleReviews = async (bundleId: string, count: number = 3) => {
    const bundle = bundles.find(b => b._id === bundleId);
    if (!bundle) {
      alert('Bundle not found');
      return;
    }

    setIsGeneratingBundleReviews(true);
    setReviewGenerateBundleId(bundleId);

    try {
      const generatedReviews = await generateBundleReviews({
        bundleTitle: bundle.title,
        bundleDescription: bundle.description || 'A curated collection of pet portraits',
        productCount: bundle.items?.length || 3,
        count: count
      });

      // Create each generated bundle review
      for (const review of generatedReviews) {
        await createBundleReview({
          bundleId: bundleId as Id<"bundles">,
          name: review.name,
          rating: review.rating,
          text: review.text,
          verified: true // AI reviews are marked as verified
        });
      }

      alert(`✅ Successfully generated ${generatedReviews.length} bundle reviews!`);
    } catch (err) {
      console.error('Failed to generate bundle reviews:', err);
      alert('Failed to generate bundle reviews. Please try again.');
    }

    setIsGeneratingBundleReviews(false);
    setReviewGenerateBundleId(null);
  };

  const deleteItem = async (id: string) => {
    if (window.confirm("Are you sure you want to remove this piece from the collection?")) {
      await removeProduct({ id: id as Id<"products"> });
    }
  };

  const updateItem = async (id: string, updates: Partial<ManagedGalleryItem>) => {
    await updateProduct({ id: id as Id<"products">, updates });
  };

  const handleSingleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewProduct({ ...newProduct, imageFile: file });
    }
  };

  const handleBulkGenerateContent = async () => {
    if (!items || items.length === 0) {
      alert('No products found to generate content for');
      return;
    }

    if (!window.confirm(`Generate AI content for all ${items.length} products? This will update titles, descriptions, alt text, and slugs.`)) {
      return;
    }

    setIsBulkGenerating(true);
    setBulkGenerateProgress({ current: 0, total: items.length });

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      setBulkGenerateProgress({ current: i + 1, total: items.length });

      try {
        const generatedContent = await generateProductContent({
          productId: item._id,
          productName: item.name || 'Pet Portrait',
          animal: item.animal || 'Pet',
          style: item.style || 'Watercolor'
        });

        await updateProduct({
          id: item._id,
          updates: {
            name: generatedContent.title,
            metaDescription: generatedContent.metaDescription,
            description: generatedContent.description,
            altText: generatedContent.altText,
            slug: generatedContent.slug
          }
        });

        successCount++;
      } catch (err) {
        console.error(`Failed to generate content for ${item.name}:`, err);
        failCount++;
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    setIsBulkGenerating(false);
    setBulkGenerateProgress({ current: 0, total: 0 });
    alert(`Bulk generation complete!\n✅ Success: ${successCount}\n❌ Failed: ${failCount}`);
  };

  const handleUpdateProduct = async (productId: string) => {
    if (!editData || Object.keys(editData).length === 0) {
      alert('No changes to save');
      return;
    }

    try {
      await updateProduct({
        id: productId as Id<"products">,
        updates: editData
      });
      setEditingId(null);
      setEditData({});
    } catch (err) {
      console.error('Failed to update product:', err);
      alert('Failed to update product');
    }
  };

  const handleAddSingleProduct = async () => {
    if (!newProduct.imageFile) {
      alert('Please select an image file');
      return;
    }
    
    if (!newProduct.name.trim()) {
      alert('Please enter a product name');
      return;
    }
    
    setIsUploading(true);
    try {
      // Upload to Convex storage instead of base64
      const uploadUrl = await generateUploadUrl();
      const result = await fetch(uploadUrl, {
        method: 'POST',
        headers: { 'Content-Type': newProduct.imageFile.type },
        body: newProduct.imageFile
      });
      const { storageId } = await result.json();
      const imageUrl = await getStorageUrl({ storageId });
      
      if (!imageUrl) {
        throw new Error('Failed to get storage URL');
      }
      
      // Auto-generate content from title if fields are empty
      let productData = {
        url: imageUrl,
        name: newProduct.name.trim(),
        animal: newProduct.animal.trim() || 'Unknown',
        style: newProduct.style.trim() || 'Heritage Watercolor',
        altText: newProduct.altText.trim() || undefined,
        slug: newProduct.slug.trim() || undefined,
        price: newProduct.price.trim() || '13',
        metaDescription: newProduct.metaDescription.trim() || undefined,
        description: newProduct.description.trim() || undefined
      };
      
      // If most fields are empty, auto-generate everything from title
      const needsGeneration = !newProduct.animal.trim() && 
                              !newProduct.metaDescription.trim() && 
                              !newProduct.description.trim();
      
      if (needsGeneration) {
        try {
          const generated = await generateFromTitle({ productTitle: newProduct.name.trim() });
          productData = {
            ...productData,
            animal: generated.animal || productData.animal,
            style: generated.style || productData.style,
            altText: generated.altText || productData.altText,
            slug: generated.slug || productData.slug,
            metaDescription: generated.metaDescription || productData.metaDescription,
            description: generated.description || productData.description
          };
        } catch (genErr) {
          console.warn('AI generation failed, using defaults:', genErr);
          // Continue with manual/default values if AI fails
        }
      }
      
      await addProduct(productData);
      
      // Reset form
      setNewProduct({ 
        name: '', 
        animal: '', 
        style: 'Heritage Watercolor', 
        price: '13', 
        slug: '', 
        altText: '',
        metaDescription: '',
        description: '',
        imageFile: null
      });
      if (singleFileInputRef.current) singleFileInputRef.current.value = '';
      
      alert('Product added successfully!');
    } catch (err) {
      console.error("Single upload error", err);
      alert(`Failed to add product: ${err}`);
    }
    setIsUploading(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6 animate-in fade-in duration-700">
        <div className="bg-white border border-cream-200 p-10 rounded-[2.5rem] shadow-2xl max-w-md w-full space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-lavender-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <div className="text-center space-y-2 relative z-10">
            <span className="px-4 py-1.5 bg-lavender-100/50 text-lavender-200 border border-lavender-200/30 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              Restricted Area
            </span>
            <h1 className="text-3xl font-display font-black text-black">Studio Admin</h1>
            <p className="text-gray-400 font-medium">Please verify your identity to access the heritage archives.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter Studio Key..."
                className={`w-full bg-cream-100 border ${authError ? 'border-red-500/50 focus:border-red-500' : 'border-cream-200 focus:border-lavender-400'} px-6 py-4 rounded-2xl text-black outline-none transition-all placeholder:text-gray-400 font-medium`}
                autoFocus
              />
              {authError && (
                <p className="text-red-400 text-xs font-bold px-2 animate-in slide-in-from-left-2">Invalid access key provided.</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest hover:bg-lavender-400 hover:text-white transition-all shadow-lg shadow-white/5 active:scale-95"
            >
              Access Studio
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in duration-700">
      {/* Header */}
      <div className="mb-12">
        <div className="space-y-4 max-w-3xl">
          <span className="px-4 py-1.5 bg-lavender-100/50 text-lavender-200 border border-lavender-200/30 rounded-full text-xs font-black uppercase tracking-[0.2em]">
            Admin Studio Control
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-black text-black tracking-tight leading-tight">
            Gallery <span className="text-lavender-400">Management</span>
          </h1>
          <p className="text-gray-500 font-medium text-lg leading-relaxed">
            Upload products, generate AI content, manage reviews, and curate your gallery collection.
          </p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-2 mb-8 p-2 bg-white border border-cream-200 rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('upload')}
          className={`px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3 ${
            activeTab === 'upload'
              ? 'bg-lavender-400 text-white shadow-lg shadow-lavender-400/20'
              : 'text-gray-500 hover:text-black hover:bg-cream-50'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
          Bulk Upload
        </button>
        <button
          onClick={() => setActiveTab('manage')}
          className={`px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3 ${
            activeTab === 'manage'
              ? 'bg-purple-600 text-black shadow-lg shadow-purple-500/20'
              : 'text-gray-500 hover:text-black hover:bg-cream-50'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
          </svg>
          AI & Edit
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3 ${
            activeTab === 'reviews'
              ? 'bg-green-600 text-black shadow-lg shadow-green-500/20'
              : 'text-gray-500 hover:text-black hover:bg-cream-50'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
          Reviews
        </button>
        <button
          onClick={() => setActiveTab('bundles')}
          className={`px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3 ${
            activeTab === 'bundles'
              ? 'bg-lavender-400 text-white shadow-lg shadow-lavender-400/20'
              : 'text-gray-500 hover:text-black hover:bg-cream-50'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
          </svg>
          Bundles ({bundles.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {/* Upload Tab */}
        {activeTab === 'upload' && (
          <div className="space-y-8">
            {/* Single Product Upload Section */}
            <div className="bg-gradient-to-br from-blue-950/20 to-slate-900/50 border-2 border-lavender-400/20 p-8 rounded-3xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-display font-black text-black mb-2">Add New Product</h2>
                  <p className="text-gray-500">Upload an image and enter a title. AI will generate all product content automatically.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-purple-400 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                </svg>
                <span className="font-bold">AI-Powered Content Generation Available</span>
              </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleSingleUpload}
            className="hidden"
            ref={singleFileInputRef}
          />
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Product Title</label>
                <button
                  onClick={async () => {
                    if (!newProduct.name.trim()) {
                      alert('Please enter a product title first');
                      return;
                    }
                    setIsGenerating('all');
                    try {
                      const result = await generateFromTitle({ productTitle: newProduct.name });
                      setNewProduct({ 
                        ...newProduct, 
                        animal: result.animal,
                        style: result.style,
                        metaDescription: result.metaDescription,
                        description: result.description,
                        altText: result.altText,
                        slug: result.slug
                      });
                      alert('✅ All content generated successfully!');
                    } catch (e) { 
                      console.error(e); 
                      alert('Failed to generate content. Please try again.');
                    }
                    setIsGenerating(null);
                  }}
                  disabled={isGenerating === 'all' || !newProduct.name.trim()}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-black rounded-lg text-xs font-black uppercase tracking-widest transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {isGenerating === 'all' ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                      </svg>
                      Auto-Generate All
                    </>
                  )}
                </button>
              </div>
              <input
                className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400"
                placeholder="e.g. Golden Retriever Watercolor Portrait"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
              <p className="text-xs text-gray-500 italic">💡 Just enter the title and upload an image - AI generates everything automatically when you click "Add Product"!</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Animal Type</label>
                <input
                  className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400"
                  placeholder="Auto-generated or edit"
                  value={newProduct.animal}
                  onChange={(e) => setNewProduct({ ...newProduct, animal: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Art Style</label>
                <input
                  className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400"
                  placeholder="Auto-generated or edit"
                  value={newProduct.style}
                  onChange={(e) => setNewProduct({ ...newProduct, style: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Price (USD)</label>
                <input
                  className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400"
                  type="number"
                  placeholder="13"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">URL Slug</label>
                <input
                  className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400"
                  placeholder="Auto-generated"
                  value={newProduct.slug}
                  onChange={(e) => setNewProduct({ ...newProduct, slug: e.target.value })}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Alt Text (SEO)</label>
              <input
                className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400"
                placeholder="Auto-generated"
                value={newProduct.altText}
                onChange={(e) => setNewProduct({ ...newProduct, altText: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Meta Description (SEO)</label>
            <textarea
              className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400 min-h-[80px]"
              placeholder="Auto-generated"
              value={newProduct.metaDescription}
              onChange={(e) => setNewProduct({ ...newProduct, metaDescription: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Full Description</label>
            <textarea
              className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400 min-h-[120px]"
              placeholder="Auto-generated"
              value={newProduct.description}
              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            />
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => singleFileInputRef.current?.click()}
              className="flex-1 py-3 bg-cream-200 text-black rounded-xl text-sm font-black uppercase tracking-widest hover:bg-cream-300 transition-colors"
            >
              {newProduct.imageFile ? `Selected: ${newProduct.imageFile.name}` : 'Choose Image'}
            </button>
            <button
              onClick={handleAddSingleProduct}
              disabled={!newProduct.imageFile || isUploading}
              className="flex-1 py-3 bg-green-600 text-black rounded-xl text-sm font-black uppercase tracking-widest hover:bg-green-700 transition-colors disabled:bg-cream-300 disabled:cursor-not-allowed"
            >
              {isUploading ? 'Adding...' : 'Add Product'}
            </button>
          </div>
            </div>
          </div>
        )}

      {/* Manage & AI Generate Tab */}
      {activeTab === 'manage' && (
        <div className="space-y-8">
          {/* AI Generation Section */}
          <div className="bg-gradient-to-br from-purple-950/20 to-slate-900/50 border-2 border-purple-500/20 p-8 rounded-3xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-display font-black text-black mb-2">AI Content Generator</h2>
                <p className="text-gray-500">Generate SEO-optimized titles, descriptions, and metadata for all products.</p>
              </div>
              <button
                onClick={handleBulkGenerateContent}
                disabled={isBulkGenerating || items.length === 0}
                className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-black rounded-2xl font-black uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 shadow-xl shadow-purple-500/20"
              >
                {isBulkGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Generating {bulkGenerateProgress.current}/{bulkGenerateProgress.total}</span>
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                    </svg>
                    <span>Generate All with AI ({items.length} products)</span>
                  </>
                )}
              </button>
            </div>
            
            {isBulkGenerating && (
              <div className="mt-6 p-4 bg-purple-900/20 border border-purple-500/30 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
                  <span className="text-purple-400 font-bold">
                    AI is generating content... {bulkGenerateProgress.current} of {bulkGenerateProgress.total}
                  </span>
                </div>
                <div className="mt-3 bg-cream-50 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-purple-500 h-full transition-all duration-300"
                    style={{ width: `${(bulkGenerateProgress.current / bulkGenerateProgress.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          {/* Bulk Actions */}
          <div className="flex gap-4 items-center">
            <button
              onClick={() => setShowBundleModal(true)}
              disabled={selectedIds.size < 2}
              className={`px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all shadow-xl flex items-center gap-3 ${selectedIds.size < 2 ? 'bg-cream-50 text-gray-400 opacity-50 cursor-not-allowed' : 'bg-white text-black hover:bg-slate-200'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
              Create Bundle ({selectedIds.size})
            </button>
            
            {selectedIds.size > 0 && (
              <button
                onClick={() => {
                  if (window.confirm(`Delete ${selectedIds.size} selected products?`)) {
                    selectedIds.forEach(id => removeProduct({ id: id as any }));
                    setSelectedIds(new Set());
                  }
                }}
                className="px-8 py-4 bg-red-600 hover:bg-red-700 text-black rounded-2xl font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
                Bulk Delete ({selectedIds.size})
              </button>
            )}
            
            <span className="text-gray-400 text-sm">
              {items.length} total products
            </span>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {items.map((item) => (
              <div key={item._id} className="group flex flex-col gap-6 p-6 bg-white/80 border border-cream-200 rounded-[2.5rem] transition-all hover:bg-white hover:border-purple-500/30">
                <div
                  className={`canvas-frame shadow-xl aspect-square overflow-hidden relative cursor-pointer ring-offset-4 ring-offset-slate-950 transition-all duration-300 ${selectedIds.has(item._id) ? 'ring-2 ring-purple-500' : ''}`}
                  onClick={() => toggleSelection(item._id)}
                >
                  <div className="frame-bevel"></div>
                  <div className="canvas-inner bg-white w-full h-full p-0 flex items-center justify-center relative">
                    <img
                      src={item.url}
                      alt={item.altText || item.name}
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                    <div className="absolute bottom-2 right-4 font-signature text-[10px] text-black opacity-40">Heritage Archive</div>
                    {selectedIds.has(item._id) && (
                      <div className="absolute inset-0 bg-purple-500/20 flex items-center justify-center z-10">
                        <div className="bg-purple-500 text-black rounded-full p-2">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 0 1 1.04-.208Z" clipRule="evenodd" /></svg>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Heritage No. {item._id.slice(-4)}</span>
                    {item.reviewsEnabled && (
                      <span className="text-xs bg-green-900/30 text-green-400 px-2 py-0.5 rounded-full">Reviews On</span>
                    )}
                  </div>

                  {editingId === item._id ? (
                    <div className="space-y-3">
                      <input
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-purple-500"
                        placeholder="Product Name"
                        value={editData.name || ''}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      />
                      <input
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-purple-500"
                        placeholder="Animal"
                        value={editData.animal || ''}
                        onChange={(e) => setEditData({ ...editData, animal: e.target.value })}
                      />
                      <input
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-purple-500"
                        placeholder="Style"
                        value={editData.style || ''}
                        onChange={(e) => setEditData({ ...editData, style: e.target.value })}
                      />
                      <input
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-purple-500"
                        placeholder="Alt Text"
                        value={editData.altText || ''}
                        onChange={(e) => setEditData({ ...editData, altText: e.target.value })}
                      />
                      <input
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-purple-500"
                        placeholder="URL Slug"
                        value={editData.slug || ''}
                        onChange={(e) => setEditData({ ...editData, slug: e.target.value })}
                      />
                      <textarea
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-purple-500 min-h-[60px]"
                        placeholder="Meta Description"
                        value={editData.metaDescription || ''}
                        onChange={(e) => setEditData({ ...editData, metaDescription: e.target.value })}
                      />
                      <input
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-purple-500"
                        placeholder="Price"
                        value={editData.price || ''}
                        onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                      />
                      <button
                        onClick={() => handleUpdateProduct(item._id)}
                        className="w-full py-2 bg-green-600 text-black rounded-xl text-sm font-black uppercase tracking-widest hover:bg-green-700 transition-colors"
                      >
                        Save Changes
                      </button>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-display font-black text-black leading-tight">{item.name}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-black">{item.price || '$13'}</span>
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">{item.animal} · {item.style}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={async () => {
                      if (isGeneratingForId === item._id) return;
                      
                      setIsGeneratingForId(item._id);
                      try {
                        const result = await generateProductContent({ 
                          productId: item._id,
                          productName: item.name, 
                          animal: item.animal, 
                          style: item.style 
                        });
                        await updateProduct({
                          id: item._id as any,
                          updates: {
                            name: result.title,
                            metaDescription: result.metaDescription,
                            description: result.description,
                            altText: result.altText,
                            slug: result.slug
                          }
                        });
                      } catch (e) {
                        console.error('Generate failed:', e);
                      }
                      setIsGeneratingForId(null);
                    }}
                    disabled={isGeneratingForId === item._id}
                    className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-cream-200 text-black rounded-2xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                  >
                    {isGeneratingForId === item._id ? (
                      <>
                        <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                        </svg>
                        <span>AI Generate</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex gap-2 pt-2 border-t border-cream-200">
                  <button
                    onClick={() => {
                      if (editingId === item._id) {
                        setEditingId(null);
                        setEditData({});
                      } else {
                        setEditingId(item._id);
                        setEditData({
                          name: item.name,
                          animal: item.animal,
                          style: item.style,
                          altText: item.altText,
                          slug: item.slug,
                          metaDescription: item.metaDescription,
                          price: item.price || '13'
                        });
                      }
                    }}
                    className="flex-1 py-3 bg-cream-50 text-black rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-cream-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                    </svg>
                    Edit Details
                  </button>
                  <button
                    onClick={() => deleteItem(item._id)}
                    className="p-3 bg-red-900/20 text-red-500 rounded-2xl hover:bg-red-900/40 transition-colors"
                    title="Delete"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            {items.length === 0 && !isUploading && (
              <div className="col-span-full py-32 text-center border-4 border-dashed border-cream-200 rounded-[3rem]">
                <p className="text-gray-400 font-display font-black text-2xl uppercase tracking-widest">Collection Empty</p>
                <p className="text-gray-500 font-medium">Upload products in the Upload tab to get started.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reviews Tab */}
      {activeTab === 'reviews' && (
        <div className="space-y-8">
          {/* AI Generate Reviews Section */}
          <div className="bg-gradient-to-br from-purple-950/30 to-violet-950/20 border-2 border-purple-900 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-purple-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
              </svg>
              <h2 className="text-3xl font-display font-black text-black uppercase tracking-wider">
                AI Review Generator
              </h2>
            </div>
            <p className="text-gray-500 mb-6">Generate authentic-sounding customer reviews using AI. Select a product and the number of reviews to create.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Select Product</label>
                <select
                  className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-purple-500"
                  value={reviewGenerateProductId || ''}
                  onChange={e => setReviewGenerateProductId(e.target.value || null)}
                  disabled={isGeneratingReviews}
                >
                  <option value="">Choose a product...</option>
                  {items.map(item => (
                    <option key={item._id} value={item._id}>{item.name} ({item.animal})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Number of Reviews</label>
                <div className="flex gap-2">
                  {[1, 3, 5].map(num => (
                    <button
                      key={num}
                      onClick={() => reviewGenerateProductId && handleGenerateReviews(reviewGenerateProductId, num)}
                      disabled={!reviewGenerateProductId || isGeneratingReviews}
                      className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-cream-200 disabled:cursor-not-allowed text-black rounded-xl font-black text-sm transition-colors flex items-center justify-center gap-2"
                    >
                      {isGeneratingReviews ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <span>{num}</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                          </svg>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {isGeneratingReviews && (
              <div className="p-4 bg-purple-900/20 border border-purple-500/30 rounded-xl flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
                <span className="text-purple-400 font-bold">Generating authentic reviews with AI...</span>
              </div>
            )}
          </div>

          {/* AI Generate Bundle Reviews Section */}
          <div className="bg-gradient-to-br from-blue-950/30 to-amber-950/20 border-2 border-blue-900 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-lavender-200">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
              <h2 className="text-3xl font-display font-black text-black uppercase tracking-wider">
                AI Bundle Review Generator
              </h2>
            </div>
            <p className="text-gray-500 mb-6">Generate authentic-sounding customer reviews for bundle products. These will display on bundle sales pages.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Select Bundle</label>
                <select
                  className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-lavender-400"
                  value={reviewGenerateBundleId || ''}
                  onChange={e => setReviewGenerateBundleId(e.target.value || null)}
                  disabled={isGeneratingBundleReviews}
                >
                  <option value="">Choose a bundle...</option>
                  {bundles.map(bundle => (
                    <option key={bundle._id} value={bundle._id}>{bundle.title} ({bundle.items?.length || 0} items)</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Number of Reviews</label>
                <div className="flex gap-2">
                  {[1, 3, 5].map(num => (
                    <button
                      key={num}
                      onClick={() => reviewGenerateBundleId && handleGenerateBundleReviews(reviewGenerateBundleId, num)}
                      disabled={!reviewGenerateBundleId || isGeneratingBundleReviews}
                      className="flex-1 py-3 bg-lavender-500 hover:bg-lavender-600 disabled:bg-cream-200 disabled:cursor-not-allowed text-white rounded-xl font-black text-sm transition-colors flex items-center justify-center gap-2"
                    >
                      {isGeneratingBundleReviews ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <span>{num}</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                          </svg>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {isGeneratingBundleReviews && (
              <div className="p-4 bg-blue-900/20 border border-lavender-400/30 rounded-xl flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin"></div>
                <span className="text-lavender-200 font-bold">Generating authentic bundle reviews with AI...</span>
              </div>
            )}
            
            {/* Show existing bundle reviews count */}
            {bundles.length > 0 && (
              <div className="mt-4 pt-4 border-t border-cream-200">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">Bundle Reviews Summary</p>
                <div className="flex flex-wrap gap-2">
                  {bundles.map(bundle => {
                    const reviewCount = allBundleReviews.filter(r => r.bundleId === bundle._id).length;
                    return (
                      <span key={bundle._id} className="px-3 py-1 bg-cream-50 rounded-lg text-sm text-gray-600">
                        {bundle.title}: <span className="text-lavender-200 font-bold">{reviewCount}</span> reviews
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Create Review Section */}
          <div className="bg-gradient-to-br from-green-950/30 to-emerald-950/20 border-2 border-green-900 rounded-3xl p-8">
            <h2 className="text-3xl font-display font-black text-black uppercase tracking-wider mb-6">
              Create Manual Review
            </h2>
            <button
              onClick={() => setShowCreateReviewModal(true)}
              className="px-8 py-4 bg-green-600 hover:bg-green-700 text-black rounded-2xl font-black uppercase tracking-widest transition-colors flex items-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add New Review
            </button>
          </div>

          {/* Manage Reviews Section */}
          <div className="bg-gradient-to-br from-green-950/30 to-emerald-950/20 border-2 border-green-900 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-display font-black text-black uppercase tracking-wider">
                Manage Reviews
              </h2>
              <button
                onClick={() => setShowReviewsPanel(true)}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-black rounded-2xl font-black uppercase tracking-widest transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                </svg>
                View All Reviews
              </button>
            </div>
            <p className="text-gray-500 text-lg">
              Manage customer reviews, ratings, and testimonials for your products.
            </p>
          </div>
        </div>
      )}

      {/* Bundles Tab */}
      {activeTab === 'bundles' && (
        <div className="space-y-8">
          {/* Bundles Header */}
          <div className="bg-gradient-to-br from-blue-950/20 to-slate-900/50 border-2 border-blue-500/20 p-8 rounded-3xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-display font-black text-black mb-2">Bundle Management</h2>
                <p className="text-gray-500">Create, edit, and manage product bundles. Select products in the "AI & Edit" tab to create new bundles.</p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-lavender-200">{bundles.length}</p>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Total Bundles</p>
              </div>
            </div>
          </div>

          {/* Bundles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bundles.map((bundle) => {
              const bundleReviewCount = allBundleReviews.filter(r => r.bundleId === bundle._id).length;
              const isEditing = editingBundleId === bundle._id;
              
              return (
                <div key={bundle._id} className="bg-white/80 border border-cream-200 rounded-[2.5rem] p-6 hover:border-blue-500/30 transition-all">
                  {/* Bundle Preview */}
                  <div className="flex -space-x-3 mb-6 justify-center h-16">
                    {bundle.resolvedItems?.slice(0, 4).map((item: any, i: number) => (
                      <div key={i} className="w-16 h-16 rounded-full border-4 border-cream-200 bg-white overflow-hidden shadow-lg">
                        <img
                          src={item.url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    {(bundle.items?.length || 0) > 4 && (
                      <div className="w-16 h-16 rounded-full border-4 border-cream-200 bg-cream-50 flex items-center justify-center">
                        <span className="text-black font-bold text-sm">+{(bundle.items?.length || 0) - 4}</span>
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-3">
                      <input
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-lavender-400"
                        placeholder="Bundle Title"
                        value={editBundleData.title}
                        onChange={(e) => setEditBundleData({ ...editBundleData, title: e.target.value })}
                      />
                      <textarea
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-lavender-400 min-h-[60px]"
                        placeholder="Description"
                        value={editBundleData.description}
                        onChange={(e) => setEditBundleData({ ...editBundleData, description: e.target.value })}
                      />
                      <input
                        className="w-full bg-cream-50 border border-cream-300 px-3 py-2 rounded-xl text-black text-sm focus:outline-none focus:border-lavender-400"
                        placeholder="Price (e.g. $29)"
                        value={editBundleData.price}
                        onChange={(e) => setEditBundleData({ ...editBundleData, price: e.target.value })}
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={async () => {
                            await updateBundle({
                              id: bundle._id,
                              updates: {
                                title: editBundleData.title,
                                description: editBundleData.description,
                                price: editBundleData.price
                              }
                            });
                            setEditingBundleId(null);
                            setEditBundleData({ title: '', description: '', price: '' });
                          }}
                          className="flex-1 py-2 bg-green-600 text-black rounded-xl text-xs font-black uppercase tracking-widest hover:bg-green-700 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingBundleId(null);
                            setEditBundleData({ title: '', description: '', price: '' });
                          }}
                          className="flex-1 py-2 bg-cream-200 text-black rounded-xl text-xs font-black uppercase tracking-widest hover:bg-cream-300 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="text-center space-y-2 mb-4">
                        <h3 className="text-xl font-display font-black text-black">{bundle.title}</h3>
                        <p className="text-gray-500 text-sm line-clamp-2">{bundle.description}</p>
                        <div className="flex items-center justify-center gap-3">
                          <span className="text-2xl font-black text-lavender-200">{bundle.price}</span>
                          <span className="text-xs text-gray-400 bg-cream-50 px-2 py-1 rounded-full">
                            {bundle.items?.length || 0} items
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-400 mb-4 pb-4 border-b border-cream-200">
                        <span>{bundleReviewCount} reviews</span>
                        <a href={`/bundle/${bundle._id}`} target="_blank" className="text-lavender-200 hover:text-teal-300">
                          View Bundle →
                        </a>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingBundleId(bundle._id);
                            setEditBundleData({
                              title: bundle.title,
                              description: bundle.description,
                              price: bundle.price
                            });
                          }}
                          className="flex-1 py-3 bg-cream-50 text-black rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-cream-200 transition-colors flex items-center justify-center gap-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                          </svg>
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete bundle "${bundle.title}"?`)) {
                              removeBundle({ id: bundle._id });
                            }
                          }}
                          className="p-3 bg-red-900/20 text-red-500 rounded-2xl hover:bg-red-900/40 transition-colors"
                          title="Delete Bundle"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}

            {bundles.length === 0 && (
              <div className="col-span-full py-32 text-center border-4 border-dashed border-cream-200 rounded-[3rem]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mx-auto text-gray-500 mb-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
                <p className="text-gray-400 font-display font-black text-2xl uppercase tracking-widest">No Bundles Yet</p>
                <p className="text-gray-500 font-medium mt-2">Go to the "AI & Edit" tab, select products, and create a bundle.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>

    {/* All Modals */}
    {showCreateReviewModal && (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-cream-100 border-2 border-cream-200 rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-display font-black text-black uppercase tracking-wider">Create Review</h2>
            <button
              onClick={() => setShowCreateReviewModal(false)}
              className="p-2 hover:bg-cream-50 rounded-xl transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 text-gray-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Product</label>
              <select
                className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-green-500"
                value={newReview.productId}
                onChange={e => setNewReview({ ...newReview, productId: e.target.value })}
              >
                <option value="">Select a product...</option>
                {items.map(item => (
                  <option key={item._id} value={item._id}>{item.name}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Reviewer Name</label>
              <input
                className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-green-500"
                placeholder="e.g. Sarah M."
                value={newReview.name}
                onChange={e => setNewReview({ ...newReview, name: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Rating</label>
              <StarRatingInput
                rating={newReview.rating}
                onChange={(rating) => setNewReview({ ...newReview, rating })}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Review Text</label>
              <textarea
                className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-green-500 min-h-[100px]"
                placeholder="Write the review content..."
                value={newReview.text}
                onChange={e => setNewReview({ ...newReview, text: e.target.value })}
              />
            </div>
            
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="verified-purchase"
                checked={newReview.verified}
                onChange={e => setNewReview({ ...newReview, verified: e.target.checked })}
                className="w-4 h-4 rounded"
              />
              <label htmlFor="verified-purchase" className="text-sm text-gray-600">Mark as Verified Purchase</label>
            </div>
            
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => {
                  setShowCreateReviewModal(false);
                  setNewReview({ productId: '', name: '', rating: 5, text: '', verified: true, photoUrl: '' });
                }} 
                className="flex-1 py-3 text-gray-500 font-bold hover:text-black transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleCreateReview} 
                className="flex-1 py-3 bg-green-600 text-black rounded-xl font-black uppercase tracking-widest hover:bg-green-700 transition-colors"
              >
                Create Review
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    {showReviewsPanel && (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-cream-100 border-2 border-cream-200 rounded-3xl p-8 max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6 sticky top-0 bg-cream-100 pb-4 border-b border-cream-300">
            <h2 className="text-3xl font-display font-black text-black uppercase tracking-wider">Manage Reviews</h2>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowCreateReviewModal(true)} 
                className="px-4 py-2 bg-green-600 text-black rounded-xl text-sm font-bold hover:bg-green-700 flex items-center gap-2"
              >
                <span>➕</span> Create Review
              </button>
              <button
                onClick={() => setShowReviewsPanel(false)}
                className="p-2 hover:bg-cream-50 rounded-xl transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 text-gray-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="space-y-2 mb-6">
            <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Filter by Product</label>
            <select
              className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-green-500"
              value={selectedProductForReview || ''}
              onChange={e => setSelectedProductForReview(e.target.value || null)}
            >
              <option value="">All Products</option>
              {items.map(item => (
                <option key={item._id} value={item._id}>{item.name}</option>
              ))}
            </select>
          </div>
          
          <div className="space-y-4">
            {allReviews
              .filter(r => !selectedProductForReview || r.productId === selectedProductForReview)
              .map(review => (
                <div key={review._id} className={`p-4 rounded-xl border ${review.isApproved ? 'bg-cream-50/80 border-cream-300' : 'bg-yellow-900/20 border-yellow-700/50'}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-bold text-black">{review.name}</span>
                        <span className="text-teal-300">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                        {review.verified && (
                          <span className="text-xs bg-green-900/50 text-green-400 px-2 py-0.5 rounded-full">✓ Verified</span>
                        )}
                        {!review.isApproved && (
                          <span className="text-xs bg-yellow-900/50 text-teal-300 px-2 py-0.5 rounded-full">Pending</span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{review.text}</p>
                    </div>
                    <div className="flex gap-2">
                      {!review.isApproved && (
                        <button
                          onClick={() => approveReview({ id: review._id })}
                          className="px-3 py-1.5 bg-green-600 text-black text-xs rounded-lg hover:bg-green-700"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        onClick={() => {
                          if (confirm('Delete this review?')) {
                            deleteReview({ id: review._id });
                          }
                        }}
                        className="px-3 py-1.5 bg-red-600 text-black text-xs rounded-lg hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            
            {allReviews.filter(r => !selectedProductForReview || r.productId === selectedProductForReview).length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <p className="text-lg font-bold">No reviews yet</p>
                <p className="text-sm">Create your first review above.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    )}

    {/* Bundle Creation Modal */}
    {showBundleModal && (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-cream-100 border-2 border-cream-200 rounded-3xl p-8 max-w-lg w-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-display font-black text-black uppercase tracking-wider">Create Bundle</h2>
            <button
              onClick={() => setShowBundleModal(false)}
              className="p-2 hover:bg-cream-50 rounded-xl transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 text-gray-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="mb-4 p-3 bg-purple-900/20 border border-purple-500/30 rounded-xl">
            <p className="text-purple-400 text-sm font-bold">
              {selectedIds.size} products selected for this bundle
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Bundle Title</label>
              <input
                className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-purple-500"
                placeholder="e.g. Heritage Pet Collection"
                value={newBundle.title}
                onChange={e => setNewBundle({ ...newBundle, title: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Description</label>
              <textarea
                className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-purple-500 min-h-[80px]"
                placeholder="A curated collection of beautiful pet portraits..."
                value={newBundle.description}
                onChange={e => setNewBundle({ ...newBundle, description: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Bundle Price (USD)</label>
              <input
                className="w-full bg-cream-50 border border-cream-300 px-4 py-3 rounded-xl text-black focus:outline-none focus:border-purple-500"
                type="number"
                placeholder="29"
                value={newBundle.price}
                onChange={e => setNewBundle({ ...newBundle, price: e.target.value })}
              />
            </div>
            
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => {
                  setShowBundleModal(false);
                  setNewBundle({ title: '', description: '', price: '29' });
                }} 
                className="flex-1 py-3 text-gray-500 font-bold hover:text-black transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={createBundle} 
                disabled={selectedIds.size < 2}
                className="flex-1 py-3 bg-purple-600 text-black rounded-xl font-black uppercase tracking-widest hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Bundle
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
  </div>
);
};