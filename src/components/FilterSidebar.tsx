import React from 'react';
import { Filter, RotateCcw, Zap, RefreshCw, IndianRupee } from 'lucide-react';
import { Category, FilterState } from '../types';

interface FilterSidebarProps {
  categories: Category[];
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalResults: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  categories,
  filters,
  onFilterChange,
  onResetFilters,
  totalResults
}) => {
  const pricePresets = [
    { label: 'All', value: 500000000 },
    { label: '< ₹1K', value: 1000 },
    { label: '< ₹25K', value: 25000 },
    { label: '< ₹1L', value: 100000 },
    { label: '< ₹25L', value: 2500000 },
    { label: '< ₹2Cr', value: 20000000 }
  ];

  const formatPriceLabel = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)} Lakh`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-purple-100 p-5 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-purple-100">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-purple-600" />
          <h2 className="text-sm font-bold text-slate-900">Filters ({totalResults})</h2>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-1 transition"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset All</span>
        </button>
      </div>

      {/* Category Selection */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Category Store
        </label>
        <select
          value={filters.category}
          onChange={(e) => onFilterChange({ category: e.target.value })}
          className="w-full text-xs font-medium text-slate-800 bg-purple-50/50 border border-purple-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500/30"
        >
          <option value="all">All Departments ({categories.length})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-2.5">
        <div className="flex justify-between items-center text-xs">
          <label className="font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
            <IndianRupee className="w-3.5 h-3.5 text-purple-600" />
            Max Budget
          </label>
          <span className="font-black text-purple-700">{formatPriceLabel(filters.maxPrice)}</span>
        </div>

        {/* Quick presets */}
        <div className="grid grid-cols-3 gap-1.5">
          {pricePresets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => onFilterChange({ maxPrice: preset.value })}
              className={`py-1 px-1.5 rounded-lg text-[11px] font-bold border transition ${
                filters.maxPrice === preset.value
                  ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Minimum Rating
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {[4, 3, 2, 1].map((r) => (
            <button
              key={r}
              onClick={() => onFilterChange({ minRating: filters.minRating === r ? 0 : r })}
              className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1 ${
                filters.minRating === r
                  ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
              }`}
            >
              <span>{r}★ & Up</span>
            </button>
          ))}
        </div>
      </div>

      {/* Minimum Discount */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Min Discount
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {[10, 20, 30].map((d) => (
            <button
              key={d}
              onClick={() => onFilterChange({ minDiscount: filters.minDiscount === d ? 0 : d })}
              className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition ${
                filters.minDiscount === d
                  ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
              }`}
            >
              {d}%+ OFF
            </button>
          ))}
        </div>
      </div>

      {/* Checkboxes */}
      <div className="space-y-3 pt-2 border-t border-purple-100 text-xs font-medium text-slate-700">
        <label className="flex items-center gap-2 cursor-pointer hover:text-purple-900 transition">
          <input
            type="checkbox"
            checked={filters.refurbishedOnly}
            onChange={(e) => onFilterChange({ refurbishedOnly: e.target.checked })}
            className="w-4 h-4 rounded text-purple-600 accent-purple-600"
          />
          <span className="flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5 text-amber-600" />
            <span>Refurbished Items Only</span>
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer hover:text-purple-900 transition">
          <input
            type="checkbox"
            checked={filters.expressOnly}
            onChange={(e) => onFilterChange({ expressOnly: e.target.checked })}
            className="w-4 h-4 rounded text-purple-600 accent-purple-600"
          />
          <span className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            <span>Express 1-Day Delivery</span>
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer hover:text-purple-900 transition">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onFilterChange({ inStockOnly: e.target.checked })}
            className="w-4 h-4 rounded text-purple-600 accent-purple-600"
          />
          <span>In Stock Items Only</span>
        </label>
      </div>

    </div>
  );
};
