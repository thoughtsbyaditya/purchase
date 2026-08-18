import React, { useState, useEffect } from 'react';
import { Sparkles, ChevronRight, ChevronLeft, Zap, ShieldCheck, ArrowRight } from 'lucide-react';

interface BannerSliderProps {
  onSelectCategory: (catId: string) => void;
}

export const BannerSlider: React.FC<BannerSliderProps> = ({ onSelectCategory }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'slide-universe',
      badge: 'From a Nail to a Space Rocket',
      title: 'Everything Available on Earth & Beyond',
      subtitle: 'From ₹149 construction steel nails to ₹1.45 Cr Tesla Plaid hypercars and ISRO orbital rocket models. Discover the ultimate superstore catalog.',
      cta: 'Explore Aerospace & Rockets',
      categoryId: 'aerospace',
      bgGradient: 'from-slate-950 via-purple-950 to-indigo-950',
      accentColor: 'from-amber-400 to-yellow-500',
      image: 'https://images.unsplash.com/photo-1517976487504-59a1a0842099?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'slide-auto',
      badge: 'Vehicles, Wheels & Hypercars',
      title: 'From Alloy Wheels to 1,020 HP Supercars',
      subtitle: 'BBS forged alloy wheels, Michelin Pilot Sport tires, Ducati Panigale V4 superbikes, Thar Roxx 4x4 & Tesla Model S Plaid with doorstep delivery.',
      cta: 'Shop Vehicles & Wheels',
      categoryId: 'automotive',
      bgGradient: 'from-neutral-950 via-slate-900 to-zinc-950',
      accentColor: 'from-cyan-400 to-blue-500',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'slide-hardware',
      badge: 'Hardware, Tools & Heavy Machinery',
      title: 'Professional Fasteners to CAT Excavators',
      subtitle: 'High tensile galvanized nails, Stanley hammers, DeWalt cordless brushless drills, blacksmith anvils and heavy CAT industrial machinery.',
      cta: 'Shop Hardware & Tools',
      categoryId: 'hardware',
      bgGradient: 'from-amber-950 via-stone-900 to-neutral-950',
      accentColor: 'from-orange-400 to-amber-500',
      image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'slide-1',
      badge: 'Grand Festive Electronics Sale',
      title: 'Mega Deals on Flagship Devices',
      subtitle: 'Save on iPhone 15 Pro, Samsung S24 Ultra, MacBook Pro M3 Max, Sony ANC & PlayStation 5 with Instant Bank Discounts & No-Cost EMI.',
      cta: 'Shop Electronics',
      categoryId: 'mobiles',
      bgGradient: 'from-purple-950 via-purple-900 to-indigo-950',
      accentColor: 'from-fuchsia-400 to-pink-500',
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'slide-luxury',
      badge: 'Gold Bullion & Fine Instruments',
      title: '24K Pure Gold Bars to Steinway Grand Pianos',
      subtitle: 'LBMA certified 1kg gold bullion, 5-carat solitaire diamond rings, Fender custom guitars and Steinway concert grand pianos.',
      cta: 'View Gold & Luxury',
      categoryId: 'luxury_gold',
      bgGradient: 'from-yellow-950 via-amber-950 to-stone-950',
      accentColor: 'from-amber-300 to-yellow-400',
      image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800&auto=format&fit=crop&q=80'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <div className="relative overflow-hidden rounded-3xl mx-4 my-4 shadow-xl border border-purple-800/40">
      <div className={`bg-gradient-to-r ${slide.bgGradient} text-white p-6 sm:p-10 md:p-12 min-h-[280px] sm:min-h-[320px] flex items-center transition-all duration-700`}>
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Left Text */}
          <div className="md:col-span-7 space-y-4 z-10">
            <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-purple-200 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{slide.badge}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              {slide.title}
            </h1>

            <p className="text-xs sm:text-sm text-purple-200 max-w-xl leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectCategory(slide.categoryId)}
                className={`bg-gradient-to-r ${slide.accentColor} text-slate-950 font-black text-xs sm:text-sm px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition flex items-center gap-2`}
              >
                <span>{slide.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="hidden sm:flex items-center gap-4 text-xs font-semibold text-purple-200 pl-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Verified Authentic
                </span>
                <span className="flex items-center gap-1">
                  <Zap className="w-4 h-4 text-amber-400" /> Express Delivery
                </span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:col-span-5 hidden md:flex justify-center items-center relative">
            <div className="relative w-64 h-64 lg:w-72 lg:h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 bg-purple-900/40 p-3">
              <img
                src={slide.image}
                alt="Banner Feature"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Slide Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-xs transition"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-xs transition"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              currentSlide === i ? 'w-6 bg-white' : 'w-2 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
