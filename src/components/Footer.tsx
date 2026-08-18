import React from 'react';
import { ShoppingBag, ShieldCheck, Truck, RotateCcw, HeartHandshake, Sparkles, Code2, Tag, CreditCard } from 'lucide-react';

interface FooterProps {
  onOpenPolyglot: () => void;
  onOpenAdmin: () => void;
  onSelectCategory: (catId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPolyglot,
  onOpenAdmin,
  onSelectCategory
}) => {
  return (
    <footer className="bg-purple-950 text-purple-100 border-t border-purple-800/80 mt-16">
      {/* Guarantees Bar */}
      <div className="bg-purple-900/60 border-b border-purple-800/80 py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3 bg-purple-950/40 p-4 rounded-2xl border border-purple-800/50">
            <div className="p-3 bg-purple-800 rounded-xl text-purple-300">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-black text-sm text-white">100% Genuine Products</h4>
              <p className="text-xs text-purple-300">Direct from authorized brands</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-purple-950/40 p-4 rounded-2xl border border-purple-800/50">
            <div className="p-3 bg-purple-800 rounded-xl text-purple-300">
              <Truck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h4 className="font-black text-sm text-white">Express Delivery</h4>
              <p className="text-xs text-purple-300">Free shipping on orders above ₹499</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-purple-950/40 p-4 rounded-2xl border border-purple-800/50">
            <div className="p-3 bg-purple-800 rounded-xl text-purple-300">
              <RotateCcw className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h4 className="font-black text-sm text-white">7-Day Free Replacement</h4>
              <p className="text-xs text-purple-300">Hassle-free doorstep exchanges</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-purple-950/40 p-4 rounded-2xl border border-purple-800/50">
            <div className="p-3 bg-purple-800 rounded-xl text-purple-300">
              <CreditCard className="w-6 h-6 text-pink-400" />
            </div>
            <div>
              <h4 className="font-black text-sm text-white">Flexible Payments</h4>
              <p className="text-xs text-purple-300">UPI, Cards, NetBanking & COD</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-md">
              <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-2xl font-black tracking-tight text-white">Purchase</span>
          </div>
          <p className="text-xs text-purple-300 leading-relaxed max-w-sm">
            India's premier e-commerce marketplace. Offering authentic electronics, certified refurbished laptops, luxury fashion, cosmetics, and groceries with best-in-market prices and seamless checkout.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenPolyglot}
              className="bg-purple-900 hover:bg-purple-800 border border-purple-700 text-purple-200 hover:text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 transition"
            >
              <Code2 className="w-4 h-4 text-purple-400" />
              <span>Multi-Language Engine (C/C++/Python/SQL/Java/JS)</span>
            </button>
          </div>
        </div>

        {/* Categories Column */}
        <div className="md:col-span-3 space-y-3 text-xs">
          <h4 className="font-black text-white uppercase tracking-wider text-sm">Top Departments</h4>
          <ul className="space-y-2 text-purple-300">
            <li><button onClick={() => onSelectCategory('mobiles')} className="hover:text-white transition">Smartphones & iPhone 15</button></li>
            <li><button onClick={() => onSelectCategory('laptops')} className="hover:text-white transition">MacBooks & Gaming Laptops</button></li>
            <li><button onClick={() => onSelectCategory('refurbished')} className="hover:text-white transition">Certified Refurbished</button></li>
            <li><button onClick={() => onSelectCategory('footwear')} className="hover:text-white transition">Crocs & Sneaker Drops</button></li>
            <li><button onClick={() => onSelectCategory('beauty')} className="hover:text-white transition">Cosmetics & Luxury Beauty</button></li>
            <li><button onClick={() => onSelectCategory('liquor')} className="hover:text-white transition">Premium Beverages</button></li>
          </ul>
        </div>

        {/* Consumer Policy */}
        <div className="md:col-span-3 space-y-3 text-xs">
          <h4 className="font-black text-white uppercase tracking-wider text-sm">Customer Care</h4>
          <ul className="space-y-2 text-purple-300">
            <li className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Best Price Guarantee</li>
            <li className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Fast Pan-India Delivery</li>
            <li className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-emerald-400" /> 1-Year Manufacturer Warranty</li>
            <li className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Instant Bank & UPI Discounts</li>
            <li><button onClick={onOpenAdmin} className="text-purple-400 hover:text-white font-bold transition">Admin Control Portal</button></li>
          </ul>
        </div>

        {/* Registered Office */}
        <div className="md:col-span-2 space-y-3 text-xs">
          <h4 className="font-black text-white uppercase tracking-wider text-sm">Registered Office</h4>
          <p className="text-purple-300 text-xs leading-relaxed">
            Purchase Retail Technologies Pvt Ltd,<br />
            Outer Ring Road, Connaught Place,<br />
            New Delhi, 110001, India<br />
            CIN: U72200DL2026PTC00123
          </p>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="bg-purple-950/80 border-t border-purple-900 py-4 px-4 text-center text-xs text-purple-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; {new Date().getFullYear()} Purchase E-Commerce Platform. All rights reserved.</span>
          <span className="text-purple-300 font-semibold">React 19 + TypeScript + Express Polyglot Architecture</span>
        </div>
      </div>
    </footer>
  );
};
