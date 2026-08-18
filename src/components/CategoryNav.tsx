import React from 'react';
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
  Shirt, 
  Footprints, 
  Sparkles, 
  Home, 
  ShoppingBag, 
  BookOpen, 
  Activity, 
  Watch, 
  Wine, 
  RefreshCw,
  LayoutGrid,
  Car,
  Rocket,
  Hammer,
  Truck,
  Ship,
  Coins,
  Sun,
  Music
} from 'lucide-react';
import { Category } from '../types';

interface CategoryNavProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-4 h-4" />,
  Car: <Car className="w-4 h-4" />,
  Rocket: <Rocket className="w-4 h-4" />,
  Hammer: <Hammer className="w-4 h-4" />,
  Truck: <Truck className="w-4 h-4" />,
  Ship: <Ship className="w-4 h-4" />,
  Coins: <Coins className="w-4 h-4" />,
  Sun: <Sun className="w-4 h-4" />,
  Music: <Music className="w-4 h-4" />,
  Laptop: <Laptop className="w-4 h-4" />,
  Headphones: <Headphones className="w-4 h-4" />,
  Shirt: <Shirt className="w-4 h-4" />,
  Footprints: <Footprints className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Home: <Home className="w-4 h-4" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4" />,
  BookOpen: <BookOpen className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
  Watch: <Watch className="w-4 h-4" />,
  Wine: <Wine className="w-4 h-4" />,
  RefreshCw: <RefreshCw className="w-4 h-4" />
};

export const CategoryNav: React.FC<CategoryNavProps> = ({
  categories,
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <nav className="bg-white border-b border-purple-100 shadow-2xs sticky top-[104px] sm:top-[112px] z-30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 overflow-x-auto py-2.5 scrollbar-none">
          {/* All Categories Button */}
          <button
            onClick={() => onSelectCategory('all')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-purple-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>All Stores</span>
          </button>

          {/* Individual Categories */}
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition shrink-0 border ${
                  isSelected
                    ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                    : 'bg-slate-50/70 text-slate-700 border-purple-100 hover:bg-purple-50 hover:border-purple-200'
                }`}
              >
                <span className={isSelected ? 'text-purple-200' : 'text-purple-600'}>
                  {iconMap[cat.iconName] || <ShoppingBag className="w-4 h-4" />}
                </span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
