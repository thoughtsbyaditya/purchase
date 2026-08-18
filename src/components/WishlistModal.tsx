import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onMoveToCart
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-purple-100 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 bg-purple-900 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-2.5">
            <Heart className="w-6 h-6 text-red-400 fill-red-400" />
            <div>
              <h2 className="text-base sm:text-lg font-black leading-tight">My Saved Wishlist ({wishlistProducts.length})</h2>
              <p className="text-xs text-purple-300">Items you've saved to buy later</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-purple-200 hover:text-white rounded-xl hover:bg-purple-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {wishlistProducts.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-3">
              <Heart className="w-16 h-16 mx-auto stroke-1 text-purple-300" />
              <div className="text-base font-bold text-slate-700">Your wishlist is empty</div>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Click the heart icon on any product in the catalog to save it for later.
              </p>
              <button
                onClick={onClose}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-md inline-block"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {wishlistProducts.map(product => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 bg-slate-50/80 p-3.5 rounded-2xl border border-purple-100 hover:border-purple-300 transition"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-16 h-16 object-contain bg-white rounded-xl border border-purple-100 p-1 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-purple-700 font-extrabold uppercase">{product.brand}</div>
                    <h4 className="text-xs font-bold text-slate-900 truncate">{product.title}</h4>
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      <span className="text-xs font-black text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
                      {product.originalPrice > product.price && (
                        <>
                          <span className="text-[11px] text-slate-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                          <span className="text-[10px] text-rose-600 font-bold">{product.discount}% off</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onMoveToCart(product)}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 shadow-sm"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Move to Cart</span>
                    </button>

                    <button
                      onClick={() => onRemoveFromWishlist(product)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
