import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { GitCompareArrows, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRESET_COMPARISONS } from '../data/softwareData';
import ComparisonTable from '../components/ComparisonTable';
import SoftwareLogo from '../components/SoftwareLogo';

export default function ComparePage() {
  const {
    softwareList,
    compareList,
    toggleCompare,
    setCompareSlugs,
    recordCompareHistory,
    addToast,
  } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedAddSlug, setSelectedAddSlug] = useState('');

  // Load ?tools=a,b,c if present in URL
  useEffect(() => {
    const toolsParam = searchParams.get('tools');
    if (toolsParam) {
      const slugs = toolsParam
        .split(',')
        .map((s) => s.trim())
        .filter((s) => softwareList.some((item) => item.slug === s))
        .slice(0, 3);
      if (slugs.length > 0) {
        setCompareSlugs(slugs);
      }
    }
  }, [searchParams, softwareList, setCompareSlugs]);

  const selectedItems = useMemo(
    () =>
      compareList
        .map((slug) => softwareList.find((s) => s.slug === slug))
        .filter(Boolean),
    [compareList, softwareList]
  );

  // Record in history when 2+ items are compared
  useEffect(() => {
    if (selectedItems.length >= 2) {
      recordCompareHistory(selectedItems.map((i) => i.slug));
    }
  }, [selectedItems, recordCompareHistory]);

  const availableToAdd = useMemo(
    () => softwareList.filter((s) => !compareList.includes(s.slug)),
    [softwareList, compareList]
  );

  const handleAddProduct = () => {
    if (!selectedAddSlug) return;
    if (compareList.length >= 3) {
      addToast('Maximum of 3 products can be compared at once', 'warning');
      return;
    }
    const target = softwareList.find((s) => s.slug === selectedAddSlug);
    toggleCompare(selectedAddSlug, target?.name);
    setSelectedAddSlug('');
  };

  const applyPreset = (slugs) => {
    setCompareSlugs(slugs);
    setSearchParams({ tools: slugs.join(',') });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-token">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f97316]">
            <GitCompareArrows size={15} />
            Software Comparison Matrix
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Compare Software Side by Side
          </h1>
          <p className="text-sm sm:text-base text-muted-ink">
            Select 2 or 3 products from the same or different categories to compare ratings, pricing models, free plan availability, supported OS, and pros & cons.
          </p>
        </div>

        {/* Add Product Selector */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
          <select
            value={selectedAddSlug}
            onChange={(e) => setSelectedAddSlug(e.target.value)}
            disabled={compareList.length >= 3}
            aria-label="Choose software to add to comparison"
            className="h-11 px-3.5 rounded-xl border border-token surface-elevated text-sm text-ink min-w-[230px] focus:outline-none focus:border-[#f97316] disabled:opacity-50"
          >
            <option value="">
              {compareList.length >= 3
                ? 'Maximum 3 products selected'
                : '+ Add software to compare...'}
            </option>
            {availableToAdd.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.category})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleAddProduct}
            disabled={!selectedAddSlug || compareList.length >= 3}
            className="h-11 px-5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-40 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus size={16} />
            Add
          </button>

          {compareList.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setCompareSlugs([]);
                setSearchParams({});
              }}
              className="h-11 px-4 rounded-xl border border-token surface-secondary hover:border-[#f97316] text-xs font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw size={14} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Popular Comparison Presets */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-ink">
          <Sparkles size={14} className="text-[#f97316]" />
          Popular Comparisons
        </div>
        <div className="flex flex-wrap gap-2.5">
          {PRESET_COMPARISONS.map((preset) => {
            const active =
              preset.slugs.length === compareList.length &&
              preset.slugs.every((s) => compareList.includes(s));
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.slugs)}
                className={`px-4 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#f97316] bg-[#f97316] text-white'
                    : 'border-token surface-elevated text-ink hover:border-[#f97316]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Slots Summary */}
      {selectedItems.length === 1 && (
        <div className="p-4 rounded-2xl border border-[#f97316]/40 bg-[#f97316]/8 text-sm text-ink flex flex-wrap items-center justify-between gap-3">
          <span>
            You have selected <strong>{selectedItems[0].name}</strong>. Add at least one more product above to compare side by side.
          </span>
        </div>
      )}

      {selectedItems.length === 0 ? (
        <div className="p-12 rounded-3xl border border-dashed border-token surface-secondary text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl surface-elevated border border-token flex items-center justify-center mx-auto text-[#f97316]">
            <GitCompareArrows size={24} />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="font-display font-bold text-xl text-ink">
              No software selected for comparison
            </h2>
            <p className="text-sm text-muted-ink">
              Pick a preset comparison above, choose tools from the selector, or browse the marketplace to add up to 3 products.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => applyPreset(['chatgpt', 'claude'])}
              className="px-5 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold cursor-pointer"
            >
              Load ChatGPT vs Claude
            </button>
            <Link
              to="/explore"
              className="px-5 py-2.5 rounded-xl border border-token surface-elevated text-sm font-semibold text-ink hover:border-[#f97316]"
            >
              Browse Directory
            </Link>
          </div>
        </div>
      ) : (
        <ComparisonTable items={selectedItems} onRemove={toggleCompare} />
      )}

      {/* Cross-category quick-add suggestions */}
      {selectedItems.length < 3 && (
        <section className="pt-4 space-y-4">
          <h2 className="font-display font-bold text-lg text-ink">
            Quick Add Any Software (Cross-Category Supported)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {availableToAdd.slice(0, 6).map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => toggleCompare(item.slug, item.name)}
                className="p-3 rounded-2xl border border-token surface-elevated hover:border-[#f97316] flex flex-col items-center text-center gap-2 transition-colors cursor-pointer"
              >
                <SoftwareLogo software={item} size="sm" />
                <div className="min-w-0 w-full">
                  <div className="text-xs font-bold text-ink truncate">{item.name}</div>
                  <div className="text-[11px] text-muted-ink truncate">{item.category}</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
