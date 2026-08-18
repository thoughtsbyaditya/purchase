import React from 'react';
import { Sparkles, Flame, ThumbsUp, Tag, RefreshCw } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface HomeShelvesProps {
  products: Product[];
  onSelectProduct: (p: Product) => void;
  onAddToCart: (p: Product, e: React.MouseEvent) => void;
  getCartQuantity: (pId: string) => number;
  isProductWishlisted: (pId: string) => boolean;
  onToggleWishlist: (p: Product, e: React.MouseEvent) => void;
  onViewAllCategory?: (categoryId: string) => void;
  onRefreshShelves?: () => void;
  isRefreshing?: boolean;
}

export const HomeShelves: React.FC<HomeShelvesProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  getCartQuantity,
  isProductWishlisted,
  onToggleWishlist,
  onRefreshShelves,
  isRefreshing = false
}) => {
  const activeProducts = products.filter(p => p.isActive !== false);

  const featured = activeProducts.filter(p => p.isFeatured).slice(0, 4);
  const trending = activeProducts.filter(p => p.isTrending).slice(0, 4);
  const topDeals = activeProducts.filter(p => p.discount >= 25).slice(0, 4);
  const recommended = activeProducts.filter(p => p.isRecommended || p.rating >= 4.8).slice(0, 4);

  return (
    <div className="space-y-10 my-8">
      {/* Featured Products Shelf */}
      {featured.length > 0 && (
        <section className="bg-gradient-to-b from-purple-50/70 to-white p-5 sm:p-6 rounded-3xl border border-purple-100/80">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-600 text-white rounded-xl shadow-xs">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900">Featured Flagship Launches</h2>
                <p className="text-xs text-slate-500 font-medium">Handpicked premium products with exclusive bank offers</p>
              </div>
            </div>

            {onRefreshShelves && (
              <button
                onClick={onRefreshShelves}
                disabled={isRefreshing}
                className="flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-white hover:bg-purple-100/80 px-3.5 py-1.5 rounded-xl border border-purple-200 shadow-2xs transition active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-purple-600' : ''}`} />
                <span>{isRefreshing ? 'Refreshing...' : 'Shuffle Featured'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {featured.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
                cartQuantity={getCartQuantity(product.id)}
                isWishlisted={isProductWishlisted(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      )}

      {/* Top Deals Shelf */}
      {topDeals.length > 0 && (
        <section className="bg-gradient-to-b from-rose-50/40 via-purple-50/20 to-white p-5 sm:p-6 rounded-3xl border border-rose-100/60">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-rose-600 text-white rounded-xl shadow-xs">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900">Top Deals & Steals (Up to 50% Off)</h2>
                <p className="text-xs text-slate-500 font-medium">Limited-time price drops on verified bestsellers</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {topDeals.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
                cartQuantity={getCartQuantity(product.id)}
                isWishlisted={isProductWishlisted(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      )}

      {/* Trending Products Shelf */}
      {trending.length > 0 && (
        <section className="bg-gradient-to-b from-amber-50/40 via-purple-50/30 to-white p-5 sm:p-6 rounded-3xl border border-amber-100/60">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-tr from-amber-500 to-orange-500 text-white rounded-xl shadow-xs">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900">Trending Now on Purchase</h2>
                <p className="text-xs text-slate-500 font-medium">Most purchased items in the last 24 hours across India</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {trending.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
                cartQuantity={getCartQuantity(product.id)}
                isWishlisted={isProductWishlisted(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recommended For You */}
      {recommended.length > 0 && (
        <section className="bg-white p-5 sm:p-6 rounded-3xl border border-purple-100">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-xs">
                <ThumbsUp className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900">Recommended For You</h2>
                <p className="text-xs text-slate-500 font-medium">Top rated with 4.8★+ verified customer reviews</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {recommended.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
                cartQuantity={getCartQuantity(product.id)}
                isWishlisted={isProductWishlisted(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
