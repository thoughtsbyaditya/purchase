import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Bookmark, ShieldCheck, ArrowRight, ShoppingBag, Zap, Sparkles, Tag, Check, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onSaveForLater?: (item: CartItem) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onSaveForLater,
  onProceedToCheckout
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const mrpTotal = cartItems.reduce((acc, item) => acc + (item.product.originalPrice || item.product.price) * item.quantity, 0);
  const mrpDiscount = mrpTotal > subtotal ? mrpTotal - subtotal : 0;
  
  const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 40;
  
  let couponDiscount = 0;
  if (appliedCoupon) {
    couponDiscount = appliedCoupon.discount;
  }

  const finalTotal = Math.max(0, subtotal + deliveryFee - couponDiscount);
  const totalSavings = mrpDiscount + couponDiscount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (code === 'PURCHASE500' && subtotal >= 2000) {
      setAppliedCoupon({ code: 'PURCHASE500', discount: 500 });
    } else if (code === 'SUPER10' && subtotal >= 1000) {
      setAppliedCoupon({ code: 'SUPER10', discount: Math.min(1500, Math.round(subtotal * 0.1)) });
    } else if (code === 'WELCOME100') {
      setAppliedCoupon({ code: 'WELCOME100', discount: 100 });
    } else {
      setCouponError('Invalid coupon or minimum order value not met (try WELCOME100 or SUPER10).');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-purple-100 animate-in slide-in-from-right duration-300">
        
        {/* Cart Header */}
        <div className="p-4 sm:p-5 bg-purple-900 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-purple-300" />
            <h2 className="text-lg font-black tracking-tight">Shopping Cart ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-purple-200 hover:text-white hover:bg-purple-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Goal Bar */}
        {cartItems.length > 0 && (
          <div className="bg-purple-50 p-3 border-b border-purple-100 text-xs">
            {subtotal >= 499 ? (
              <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                <Truck className="w-4 h-4 text-emerald-600" />
                <span>You've unlocked <strong>FREE Pan-India Delivery!</strong></span>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex justify-between text-slate-700 font-semibold">
                  <span>Add <strong>₹{499 - subtotal}</strong> more for FREE Delivery</span>
                  <span>{Math.round((subtotal / 499) * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-purple-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-600 rounded-full transition-all duration-300" 
                    style={{ width: `${Math.min(100, (subtotal / 499) * 100)}%` }} 
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-3 p-6">
              <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center text-purple-400">
                <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
              </div>
              <div className="text-base font-bold text-slate-700">Your shopping cart is empty</div>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Explore our catalog of flagship electronics, authentic sneakers, cosmetics, luxury fashion and gourmet products.
              </p>
              <button
                onClick={onClose}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-md"
              >
                Explore Products
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.product.id} className="flex gap-3 bg-slate-50/90 rounded-2xl p-3.5 border border-purple-100">
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="w-16 h-16 object-contain bg-white rounded-xl border border-purple-100 shrink-0 p-1"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.product.title}</h4>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-slate-400 hover:text-red-500 p-0.5 transition"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-purple-700 font-extrabold uppercase">{item.product.brand}</span>
                      {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                        <span className="text-[10px] text-slate-500 font-medium">
                          ({Object.values(item.selectedVariants).join(', ')})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-purple-100/60">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="text-xs font-black text-slate-900">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      {item.product.originalPrice > item.product.price && (
                        <span className="text-[10px] text-slate-400 line-through">
                          ₹{(item.product.originalPrice * item.quantity).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {onSaveForLater && (
                        <button
                          onClick={() => onSaveForLater(item)}
                          className="text-[10px] text-purple-700 hover:underline font-bold flex items-center gap-0.5"
                          title="Save for Later / Move to Wishlist"
                        >
                          <Bookmark className="w-3 h-3" />
                          <span className="hidden sm:inline">Save</span>
                        </button>
                      )}

                      <div className="flex items-center gap-1.5 bg-white border border-purple-200 rounded-lg px-2 py-0.5 shadow-2xs">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="text-purple-700 hover:text-purple-950 font-bold p-0.5"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-black text-slate-900 w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="text-purple-700 hover:text-purple-950 font-bold p-0.5"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-slate-50 border-t border-purple-100 space-y-3">
            
            {/* Coupon input */}
            <form onSubmit={handleApplyCoupon} className="space-y-1">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon (e.g. WELCOME100, SUPER10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 bg-white border border-purple-200 rounded-xl px-3 py-1.5 text-xs uppercase font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="bg-purple-900 hover:bg-purple-950 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <div className="text-[11px] text-emerald-700 font-bold flex items-center justify-between">
                  <span>Coupon {appliedCoupon.code} applied (-₹{appliedCoupon.discount})</span>
                  <button onClick={() => setAppliedCoupon(null)} className="text-red-500 hover:underline">Remove</button>
                </div>
              )}
              {couponError && (
                <div className="text-[10px] text-rose-600 font-semibold">{couponError}</div>
              )}
            </form>

            {/* Price breakdown table with real calculations */}
            <div className="space-y-1.5 text-xs text-slate-600 font-medium bg-white p-3.5 rounded-2xl border border-purple-100">
              <div className="flex justify-between">
                <span>Total MRP ({totalQuantity} items)</span>
                <span>₹{mrpTotal.toLocaleString('en-IN')}</span>
              </div>
              {mrpDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount on MRP</span>
                  <span>-₹{mrpDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Coupon Discount ({appliedCoupon.code})</span>
                  <span>-₹{appliedCoupon.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charges</span>
                {deliveryFee === 0 ? (
                  <span className="font-black text-emerald-600">FREE</span>
                ) : (
                  <span className="font-bold text-slate-900">₹{deliveryFee}</span>
                )}
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-purple-100 text-slate-900 font-black text-sm">
                <span>Total Amount</span>
                <span className="text-base text-purple-950 font-black">
                  ₹{finalTotal.toLocaleString('en-IN')}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="text-[11px] text-emerald-700 font-bold text-center bg-emerald-50 py-1 rounded-lg">
                  You will save ₹{totalSavings.toLocaleString('en-IN')} on this order!
                </div>
              )}
            </div>

            {/* Proceed to Checkout Button */}
            <button
              onClick={onProceedToCheckout}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black py-3.5 rounded-2xl shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition"
            >
              <span>Proceed to Checkout (₹{finalTotal.toLocaleString('en-IN')})</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
