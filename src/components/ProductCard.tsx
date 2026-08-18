import React from 'react';
import { Star, ShoppingCart, Heart, Zap, RefreshCw, Check, ShieldCheck, Tag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  cartQuantity: number;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
  cartQuantity,
  isWishlisted,
  onToggleWishlist
}) => {
  return (
    <div 
      onClick={() => onSelect(product)}
      className="group bg-white rounded-3xl border border-purple-100/80 shadow-xs hover:shadow-xl hover:border-purple-300 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer relative"
    >
      {/* Top Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
        {product.badge ? (
          <span className="bg-purple-900 text-purple-100 font-extrabold text-[10px] px-2.5 py-0.5 rounded-md shadow-sm uppercase tracking-wider">
            {product.badge}
          </span>
        ) : product.discount > 10 ? (
          <span className="bg-rose-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-md shadow-sm uppercase tracking-wider flex items-center gap-1">
            <Tag className="w-2.5 h-2.5" />
            {product.discount}% OFF
          </span>
        ) : null}

        {product.isRefurbished && (
          <span className="bg-amber-500 text-white font-bold text-[10px] px-2 py-0.5 rounded-md shadow-sm flex items-center gap-1">
            <RefreshCw className="w-2.5 h-2.5" />
            <span>Refurbished</span>
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      {onToggleWishlist && (
        <button
          onClick={(e) => onToggleWishlist(product, e)}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full border backdrop-blur-md transition shadow-xs ${
            isWishlisted
              ? 'bg-red-50 text-red-500 border-red-200'
              : 'bg-white/80 text-slate-400 border-slate-200/80 hover:text-red-500 hover:bg-white'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      )}

      {/* Product Image */}
      <div className="relative aspect-square w-full overflow-hidden bg-purple-50/30 p-4 sm:p-6 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Product Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Brand & Stock */}
          <div className="flex items-center justify-between text-[11px] text-purple-700 font-extrabold uppercase tracking-wider mb-1">
            <span>{product.brand}</span>
            {product.stock <= 5 && product.stock > 0 ? (
              <span className="text-red-600 font-extrabold text-[10px] animate-pulse">
                Only {product.stock} left!
              </span>
            ) : product.isExpress ? (
              <span className="text-emerald-700 font-bold text-[10px] flex items-center gap-0.5">
                <Zap className="w-2.5 h-2.5" /> 24H Express
              </span>
            ) : null}
          </div>

          {/* Title */}
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-purple-700 transition-colors leading-snug">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="bg-emerald-700 text-white font-black text-[10px] px-1.5 py-0.5 rounded flex items-center gap-0.5">
              <span>{product.rating}</span>
              <Star className="w-2.5 h-2.5 fill-white" />
            </div>
            <span className="text-[11px] text-slate-500 font-medium">
              ({product.reviewsCount.toLocaleString('en-IN')} ratings)
            </span>
          </div>
        </div>

        {/* Pricing & Cart Action */}
        <div className="pt-2.5 border-t border-purple-50 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-lg sm:text-xl font-black text-slate-900">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-xs text-slate-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] text-rose-600 font-bold">
                    {product.discount}% off
                  </span>
                </>
              )}
            </div>
            <div className="text-[10px] text-emerald-700 font-semibold mt-0.5">
              {product.price >= 499 ? 'FREE Delivery' : '+₹40 Delivery'}
            </div>
          </div>

          <button
            onClick={(e) => onAddToCart(product, e)}
            className={`px-3 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 shadow-xs shrink-0 ${
              cartQuantity > 0
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            {cartQuantity > 0 ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>{cartQuantity} in Cart</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
