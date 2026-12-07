import React from 'react';
import { RotateCcw, Star } from 'lucide-react';

const PRICING_OPTIONS = ['Free', 'Freemium', 'Paid', 'Open Source'];
const PLATFORM_OPTIONS = ['Windows', 'Mac', 'Linux', 'Web', 'Android', 'iOS'];
const RATING_OPTIONS = [
  { label: '4.8+ stars', value: 4.8 },
  { label: '4.5+ stars', value: 4.5 },
  { label: '4.0+ stars', value: 4.0 },
];

export default function FilterSidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedPricing,
  onTogglePricing,
  minRating,
  onSelectRating,
  selectedPlatforms,
  onTogglePlatform,
  onClearAll,
  activeCount,
}) {
  return (
    <aside className="space-y-6 p-5 rounded-2xl border border-token surface-elevated">
      <div className="flex items-center justify-between pb-3 border-b border-token">
        <div>
          <h2 className="font-display font-bold text-base text-ink">Filters</h2>
          <p className="text-xs text-muted-ink">
            {activeCount > 0 ? `${activeCount} active` : 'Refine software directory'}
          </p>
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#f97316] hover:text-[#ea580c] cursor-pointer"
          >
            <RotateCcw size={13} />
            Clear all
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-ink mb-2.5">
          Category
        </h3>
        <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#171717] text-white dark:bg-white dark:text-[#171717]'
                : 'text-ink hover:bg-[#f7f7f5] dark:hover:bg-[#242424]'
            }`}
          >
            <span>All Categories</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#f97316] text-white font-semibold'
                  : 'text-ink hover:bg-[#f7f7f5] dark:hover:bg-[#242424]'
              }`}
            >
              <span className="truncate">{cat.name}</span>
              <span
                className={`text-[11px] tabular-nums ${
                  selectedCategory === cat.id ? 'text-white/90' : 'text-muted-ink'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Filter */}
      <div className="pt-4 border-t border-token">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-ink mb-2.5">
          Pricing Model
        </h3>
        <div className="space-y-2">
          {PRICING_OPTIONS.map((option) => {
            const checked = selectedPricing.includes(option);
            return (
              <label
                key={option}
                className="flex items-center gap-2.5 text-sm text-ink cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onTogglePricing(option)}
                  className="w-4 h-4 rounded accent-[#f97316] cursor-pointer"
                />
                <span className="text-xs font-medium">{option}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Rating Filter */}
      <div className="pt-4 border-t border-token">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-ink mb-2.5">
          Minimum Rating <span className="normal-case font-normal">(demo)</span>
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onSelectRating(0)}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              minRating === 0
                ? 'bg-[#f97316]/12 text-[#f97316] font-semibold'
                : 'text-muted-ink hover:text-ink'
            }`}
          >
            Any rating
          </button>
          {RATING_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelectRating(opt.value)}
              className={`w-full flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                minRating === opt.value
                  ? 'bg-[#f97316]/12 text-[#f97316] font-semibold'
                  : 'text-ink hover:bg-[#f7f7f5] dark:hover:bg-[#242424]'
              }`}
            >
              <Star size={13} className="text-[#f97316] fill-[#f97316]" />
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Platform Filter */}
      <div className="pt-4 border-t border-token">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-ink mb-2.5">
          Platforms
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {PLATFORM_OPTIONS.map((platform) => {
            const active = selectedPlatforms.includes(platform);
            return (
              <button
                key={platform}
                type="button"
                onClick={() => onTogglePlatform(platform)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#f97316] bg-[#f97316] text-white'
                    : 'border-token surface-secondary text-ink hover:border-[#f97316]'
                }`}
              >
                {platform}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
