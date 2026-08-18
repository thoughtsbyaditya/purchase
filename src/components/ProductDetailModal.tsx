import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingCart, 
  Zap, 
  ShieldCheck, 
  Truck, 
  MapPin, 
  CheckCircle2, 
  RefreshCw, 
  ThumbsUp,
  MessageSquarePlus,
  Heart,
  Plus,
  Minus,
  Check,
  CreditCard,
  Tag,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { Product, Review, User } from '../types';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, selectedVariants?: Record<string, string>) => void;
  onBuyNow: (product: Product, quantity: number, selectedVariants?: Record<string, string>) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
  currentUser: User | null;
  onAddReview?: (productId: string, review: Review) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  currentUser,
  onAddReview
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(
    product.gallery && product.gallery.length > 0 ? product.gallery[0] : product.image
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [pincode, setPincode] = useState('110001');
  const [pinChecked, setPinChecked] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'reviews'>('overview');

  // Selected Variants
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    if (product.variants) {
      product.variants.forEach(v => {
        initial[v.name] = v.selected || v.options[0];
      });
    }
    return initial;
  });

  // Review Form State
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');
  const [reviewAuthor, setReviewAuthor] = useState<string>(currentUser ? currentUser.name : 'Verified Buyer');

  const galleryImages = [
    product.image,
    ...(product.gallery || [])
  ].filter((img, idx, arr) => arr.indexOf(img) === idx);

  const reviewsList = product.reviews || [];

  // Calculate star rating distribution breakdown
  const ratingDistribution = [5, 4, 3, 2, 1].map(stars => {
    const count = reviewsList.filter(r => Math.round(r.rating) === stars).length;
    const total = reviewsList.length || 1;
    const percentage = Math.round((count / total) * 100);
    return { stars, count, percentage };
  });

  const handleVariantSelect = (variantName: string, option: string) => {
    setSelectedVariants(prev => ({ ...prev, [variantName]: option }));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      userName: reviewAuthor.trim() || 'Verified Buyer',
      rating: reviewRating,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      comment: reviewComment.trim(),
      verifiedPurchase: true
    };

    if (onAddReview) {
      onAddReview(product.id, newRev);
    }
    setReviewComment('');
    setShowReviewForm(false);
  };

  const savingsAmount = product.originalPrice > product.price 
    ? product.originalPrice - product.price 
    : 0;

  const emiAmount = Math.round(product.price / 12);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-purple-100 overflow-hidden my-auto max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:px-6 bg-purple-50/80 border-b border-purple-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-purple-900 text-purple-100 text-[11px] font-black uppercase px-2.5 py-0.5 rounded-md">
              {product.brand}
            </span>
            <span className="text-xs text-slate-500 font-mono">SKU: {product.sku}</span>
          </div>

          <div className="flex items-center gap-2">
            {onToggleWishlist && (
              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-2 rounded-full border transition ${
                  isWishlisted 
                    ? 'bg-red-50 text-red-500 border-red-200' 
                    : 'bg-white text-slate-500 hover:text-red-500 border-purple-100'
                }`}
                title={isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-purple-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            
            {/* Left Column: Gallery & Images */}
            <div className="md:col-span-5 space-y-3">
              {/* Main Image Stage */}
              <div className="relative aspect-square w-full rounded-2xl bg-purple-50/40 p-6 flex items-center justify-center border border-purple-100 overflow-hidden">
                <img
                  src={selectedImage}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain hover:scale-110 transition duration-500"
                />
                {product.isRefurbished && (
                  <div className="absolute top-3 left-3 bg-amber-500 text-white font-bold text-xs px-2.5 py-1 rounded-xl shadow-sm flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Certified Refurbished</span>
                  </div>
                )}
                {product.badge && (
                  <div className="absolute top-3 right-3 bg-purple-900 text-purple-100 font-black text-xs px-2.5 py-1 rounded-xl shadow-sm">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Thumbnail selector */}
              {galleryImages.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`w-14 h-14 rounded-xl border-2 p-1 bg-white shrink-0 overflow-hidden transition ${
                        selectedImage === imgUrl ? 'border-purple-600 shadow-md ring-2 ring-purple-200' : 'border-purple-100 hover:border-purple-300'
                      }`}
                    >
                      <img src={imgUrl} alt="thumbnail" className="w-full h-full object-contain" />
                    </button>
                  ))}
                </div>
              )}

              {/* Guarantees */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 font-semibold pt-2">
                <div className="bg-purple-50 p-2.5 rounded-2xl flex items-center gap-2 border border-purple-100">
                  <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>100% Genuine</span>
                </div>
                <div className="bg-purple-50 p-2.5 rounded-2xl flex items-center gap-2 border border-purple-100">
                  <Truck className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>24H Express Ship</span>
                </div>
                <div className="bg-purple-50 p-2.5 rounded-2xl flex items-center gap-2 border border-purple-100">
                  <RotateCcw className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>7 Days Replacement</span>
                </div>
                <div className="bg-purple-50 p-2.5 rounded-2xl flex items-center gap-2 border border-purple-100">
                  <CreditCard className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Secure Payments</span>
                </div>
              </div>
            </div>

            {/* Right Column: Information, Variants & Actions */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-black text-purple-700 uppercase tracking-wider mb-1">
                  <span>{product.brand}</span>
                  <span>•</span>
                  <span className="text-slate-500">{product.category}</span>
                </div>

                <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                  {product.title}
                </h1>

                {/* Ratings and Reviews summary */}
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <div className="bg-emerald-700 text-white font-black px-2 py-0.5 rounded-md flex items-center gap-1">
                    <span>{product.rating}</span>
                    <Star className="w-3 h-3 fill-white" />
                  </div>
                  <button 
                    onClick={() => setActiveTab('reviews')}
                    className="text-purple-700 hover:underline font-bold"
                  >
                    {product.reviewsCount.toLocaleString('en-IN')} Verified Customer Ratings & Reviews
                  </button>
                </div>
              </div>

              {/* Real Price Box */}
              <div className="bg-gradient-to-r from-purple-50 via-purple-50/50 to-indigo-50/40 rounded-3xl p-4 border border-purple-100 space-y-2">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-base text-slate-400 line-through">
                        M.R.P.: ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="bg-rose-600 text-white text-xs font-black px-2.5 py-1 rounded-xl shadow-xs">
                        {product.discount}% OFF
                      </span>
                    </>
                  )}
                </div>

                {savingsAmount > 0 && (
                  <div className="text-xs text-emerald-800 font-bold flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    <span>You save ₹{savingsAmount.toLocaleString('en-IN')} inclusive of all taxes</span>
                  </div>
                )}

                {/* Bank / EMI Offer */}
                <div className="bg-white/80 p-2.5 rounded-xl border border-purple-100 text-xs text-slate-700 space-y-1">
                  <div className="font-bold text-purple-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    <span>Offers & Financing:</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    • <strong>Bank Offer:</strong> Extra 10% Instant Discount on HDFC & ICICI Cards.
                  </p>
                  {product.price >= 3000 && (
                    <p className="text-[11px] text-slate-600">
                      • <strong>No Cost EMI:</strong> Available starting from ₹{emiAmount.toLocaleString('en-IN')}/month.
                    </p>
                  )}
                </div>
              </div>

              {/* Variants Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="space-y-3 pt-1">
                  {product.variants.map((variant) => (
                    <div key={variant.id} className="space-y-1.5">
                      <div className="text-xs font-bold text-slate-800 flex items-center justify-between">
                        <span>Select {variant.name}:</span>
                        <span className="text-purple-700 font-black">{selectedVariants[variant.name]}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {variant.options.map((opt) => {
                          const isChosen = selectedVariants[variant.name] === opt;
                          return (
                            <button
                              key={opt}
                              onClick={() => handleVariantSelect(variant.name, opt)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                                isChosen
                                  ? 'bg-purple-900 text-white border-purple-900 shadow-xs'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-xs font-bold text-slate-800">Quantity:</span>
                <div className="flex items-center gap-2 bg-slate-100 border border-purple-200 rounded-xl px-2 py-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 text-purple-700 hover:text-purple-950 font-bold"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-black text-slate-900 w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                    className="p-1 text-purple-700 hover:text-purple-950 font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">({product.stock} units in stock)</span>
              </div>

              {/* Pincode Checker */}
              <div className="space-y-1.5 pt-1">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-600" />
                  <span>Delivery Location Check</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit Pincode"
                    className="bg-purple-50/50 border border-purple-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-bold w-36 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    maxLength={6}
                  />
                  <button
                    onClick={() => setPinChecked(true)}
                    className="bg-purple-100 hover:bg-purple-200 text-purple-950 font-bold text-xs px-3.5 py-1.5 rounded-xl transition"
                  >
                    Verify
                  </button>
                </div>
                {pinChecked && (
                  <div className="text-xs text-emerald-700 font-bold flex items-center gap-1 pt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Free Express Delivery to {pincode} by Tomorrow</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-purple-100 grid grid-cols-2 gap-3">
                <button
                  onClick={() => onAddToCart(product, quantity, selectedVariants)}
                  className="bg-purple-100 hover:bg-purple-200 text-purple-950 font-black text-sm py-3.5 rounded-2xl transition flex items-center justify-center gap-2 shadow-xs"
                >
                  <ShoppingCart className="w-4 h-4 text-purple-800" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => onBuyNow(product, quantity, selectedVariants)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-black text-sm py-3.5 rounded-2xl transition flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Seller details */}
              <div className="p-3 bg-purple-50/40 rounded-2xl border border-purple-100 flex items-center justify-between text-xs text-slate-600">
                <div>
                  <span className="text-slate-500">Sold by: </span>
                  <span className="font-black text-slate-900">{product.seller?.name || 'Authorized Seller'}</span>
                </div>
                <div className="flex items-center gap-1 font-bold text-emerald-700">
                  <span>{product.seller?.rating || 4.8}★ Seller</span>
                </div>
              </div>

            </div>
          </div>

          {/* Deep Tabs Section: Overview, Specifications & Reviews */}
          <div className="pt-6 border-t border-purple-100">
            {/* Tabs Header */}
            <div className="flex items-center gap-2 border-b border-purple-100 pb-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${
                  activeTab === 'overview'
                    ? 'bg-purple-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-purple-900 hover:bg-purple-50'
                }`}
              >
                Product Description
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${
                  activeTab === 'specs'
                    ? 'bg-purple-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-purple-900 hover:bg-purple-50'
                }`}
              >
                Technical Specifications
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${
                  activeTab === 'reviews'
                    ? 'bg-purple-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-purple-900 hover:bg-purple-50'
                }`}
              >
                Customer Reviews ({reviewsList.length})
              </button>
            </div>

            {/* Tab 1: Description */}
            {activeTab === 'overview' && (
              <div className="py-4 space-y-4 text-xs text-slate-700 leading-relaxed">
                <p className="text-sm text-slate-800 font-medium">{product.description}</p>
                {product.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {product.tags.map(t => (
                      <span key={t} className="bg-purple-50 text-purple-700 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-purple-100">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Specifications */}
            {activeTab === 'specs' && (
              <div className="py-4">
                <div className="bg-purple-50/30 rounded-2xl border border-purple-100 overflow-hidden divide-y divide-purple-100">
                  {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-3 p-3 text-xs">
                      <span className="font-extrabold text-slate-500 uppercase tracking-wider text-[11px]">{key}</span>
                      <span className="col-span-2 font-bold text-slate-800">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Verified Reviews */}
            {activeTab === 'reviews' && (
              <div className="py-4 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-purple-50/40 p-4 rounded-3xl border border-purple-100">
                  <div className="md:col-span-4 flex flex-col items-center justify-center p-2 border-b md:border-b-0 md:border-r border-purple-100 text-center">
                    <span className="text-4xl font-black text-slate-900">{product.rating}</span>
                    <div className="flex text-amber-500 my-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-amber-400' : 'text-slate-300'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-slate-500 font-bold">{product.reviewsCount.toLocaleString('en-IN')} ratings</span>
                  </div>

                  <div className="md:col-span-8 space-y-1.5 flex flex-col justify-center">
                    {ratingDistribution.map((item) => (
                      <div key={item.stars} className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-slate-600 w-10">{item.stars}★</span>
                        <div className="flex-1 h-2 bg-purple-100 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full" style={{ width: `${item.percentage}%` }} />
                        </div>
                        <span className="text-slate-400 w-10 text-right">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Write Review Toggle */}
                <div className="flex justify-between items-center">
                  <h3 className="font-black text-sm text-slate-900">Customer Feedback</h3>
                  <button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="bg-purple-900 hover:bg-purple-950 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" />
                    <span>{showReviewForm ? 'Cancel' : 'Write a Review'}</span>
                  </button>
                </div>

                {/* Review Form */}
                {showReviewForm && (
                  <form onSubmit={handleReviewSubmit} className="bg-purple-50/60 p-4 rounded-2xl border border-purple-200 space-y-3">
                    <h4 className="font-bold text-xs text-purple-900">Share your genuine experience</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-700">Rating:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className="p-1"
                          >
                            <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-amber-400 text-amber-500' : 'text-slate-300'}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name (e.g. Piyush Yadav)"
                        value={reviewAuthor}
                        onChange={(e) => setReviewAuthor(e.target.value)}
                        className="w-full bg-white border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <div>
                      <textarea
                        placeholder="Write your detailed review about product quality, performance, and packaging..."
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        rows={3}
                        className="w-full bg-white border border-purple-200 rounded-xl p-3 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition"
                    >
                      Submit Review
                    </button>
                  </form>
                )}

                {/* Review Comments list */}
                <div className="space-y-3">
                  {reviewsList.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">No customer reviews yet. Be the first to review this product!</p>
                  ) : (
                    reviewsList.map((rev) => (
                      <div key={rev.id} className="p-4 rounded-2xl bg-slate-50/70 border border-purple-100 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-purple-200 text-purple-900 font-bold text-xs flex items-center justify-center">
                              {rev.userName.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-bold text-xs text-slate-900">{rev.userName}</div>
                              {rev.verifiedPurchase && (
                                <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-0.5">
                                  <CheckCircle2 className="w-2.5 h-2.5" />
                                  <span>Verified Purchase</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <span className="text-[11px] text-slate-400">{rev.date}</span>
                        </div>
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-300'}`} />
                          ))}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
