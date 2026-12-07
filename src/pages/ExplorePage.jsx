import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';
import SoftwareCard from '../components/SoftwareCard';

const PAGE_SIZE = 9;

export default function ExplorePage() {
  const { softwareList, categories } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get('category') || 'all'
  );
  const [selectedPricing, setSelectedPricing] = useState(() => {
    const p = searchParams.get('pricing');
    return p ? p.split(',') : [];
  });
  const [minRating, setMinRating] = useState(() => Number(searchParams.get('rating') || 0));
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [sortBy, setSortBy] = useState(() => searchParams.get('sort') || 'popular');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params into state when navigating from navbar/category cards
  useEffect(() => {
    const urlQ = searchParams.get('q') || '';
    const urlCat = searchParams.get('category') || 'all';
    const urlSort = searchParams.get('sort') || 'popular';
    const urlPricing = searchParams.get('pricing');
    setQuery(urlQ);
    setSelectedCategory(urlCat);
    setSortBy(urlSort);
    if (urlPricing) setSelectedPricing(urlPricing.split(','));
  }, [searchParams]);

  const togglePricing = (val) => {
    setVisibleCount(PAGE_SIZE);
    setSelectedPricing((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const togglePlatform = (val) => {
    setVisibleCount(PAGE_SIZE);
    setSelectedPlatforms((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const clearAllFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedPricing([]);
    setMinRating(0);
    setSelectedPlatforms([]);
    setSortBy('popular');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  const activeFilterCount =
    (query.trim() ? 1 : 0) +
    (selectedCategory !== 'all' ? 1 : 0) +
    selectedPricing.length +
    (minRating > 0 ? 1 : 0) +
    selectedPlatforms.length;

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = softwareList.filter((item) => {
      if (q) {
        const matchesText =
          item.name.toLowerCase().includes(q) ||
          item.vendor.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.keyFeatures.some((f) => f.toLowerCase().includes(q));
        if (!matchesText) return false;
      }

      if (selectedCategory !== 'all') {
        if (item.categoryId !== selectedCategory && item.category !== selectedCategory) {
          return false;
        }
      }

      if (selectedPricing.length > 0 && !selectedPricing.includes(item.pricingModel)) {
        return false;
      }

      if (minRating > 0 && item.demoRating < minRating) {
        return false;
      }

      if (
        selectedPlatforms.length > 0 &&
        !selectedPlatforms.every((plat) => item.platforms.includes(plat))
      ) {
        return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') {
        return b.demoRating - a.demoRating || b.demoReviewCount - a.demoReviewCount;
      }
      if (sortBy === 'newest') {
        return b.releaseOrder - a.releaseOrder;
      }
      // popular
      return b.demoReviewCount - a.demoReviewCount;
    });
  }, [
    softwareList,
    query,
    selectedCategory,
    selectedPricing,
    minRating,
    selectedPlatforms,
    sortBy,
  ]);

  const paginatedResults = filteredResults.slice(0, visibleCount);
  const hasMore = visibleCount < filteredResults.length;

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="pb-8 border-b border-token space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
              Software Marketplace
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink mt-1">
              {activeCategoryObj ? activeCategoryObj.name : 'Explore Software Directory'}
            </h1>
            <p className="text-sm text-muted-ink mt-1">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Filter real software products by category, pricing model, platform support, and sample ratings.'}
            </p>
          </div>
          <div className="text-xs font-semibold text-muted-ink px-3 py-1.5 rounded-full surface-secondary border border-token self-start md:self-auto">
            Showing {paginatedResults.length} of {filteredResults.length} products
          </div>
        </div>

        {/* Search + Controls Row */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="flex-1">
            <SearchBar
              value={query}
              onChange={(val) => {
                setQuery(val);
                setVisibleCount(PAGE_SIZE);
              }}
              onSubmit={(val) => setQuery(val)}
              showSuggestions={false}
              placeholder="Filter by software name, vendor, or feature..."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-token surface-elevated text-sm font-semibold text-ink cursor-pointer"
            >
              <SlidersHorizontal size={15} />
              Filters
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#f97316] text-white text-[11px]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <label className="inline-flex items-center gap-2 h-11 px-3 rounded-xl border border-token surface-elevated text-xs font-semibold text-muted-ink">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-ink text-sm font-semibold focus:outline-none cursor-pointer"
                aria-label="Sort software"
              >
                <option value="popular">Popular</option>
                <option value="rating">Highest Rated (Demo)</option>
                <option value="newest">Newest</option>
              </select>
            </label>

            <div
              className="inline-flex items-center p-1 rounded-xl border border-token surface-secondary"
              role="group"
              aria-label="View layout"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'surface-elevated text-[#f97316] shadow-2xs'
                    : 'text-muted-ink hover:text-ink'
                }`}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'surface-elevated text-[#f97316] shadow-2xs'
                    : 'text-muted-ink hover:text-ink'
                }`}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {selectedCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f97316]/12 text-[#f97316] text-xs font-semibold cursor-pointer"
              >
                Category: {activeCategoryObj?.name || selectedCategory}
                <X size={12} />
              </button>
            )}
            {selectedPricing.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => togglePricing(p)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full surface-secondary border border-token text-xs font-semibold text-ink cursor-pointer"
              >
                Pricing: {p}
                <X size={12} />
              </button>
            ))}
            {selectedPlatforms.map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => togglePlatform(plat)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full surface-secondary border border-token text-xs font-semibold text-ink cursor-pointer"
              >
                Platform: {plat}
                <X size={12} />
              </button>
            ))}
            {minRating > 0 && (
              <button
                type="button"
                onClick={() => setMinRating(0)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full surface-secondary border border-token text-xs font-semibold text-ink cursor-pointer"
              >
                Rating: {minRating}+
                <X size={12} />
              </button>
            )}
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#f97316] hover:underline ml-1 cursor-pointer"
            >
              <RotateCcw size={12} />
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Main Directory Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar */}
        <div className={`lg:col-span-3 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setVisibleCount(PAGE_SIZE);
            }}
            selectedPricing={selectedPricing}
            onTogglePricing={togglePricing}
            minRating={minRating}
            onSelectRating={(val) => {
              setMinRating(val);
              setVisibleCount(PAGE_SIZE);
            }}
            selectedPlatforms={selectedPlatforms}
            onTogglePlatform={togglePlatform}
            onClearAll={clearAllFilters}
            activeCount={activeFilterCount}
          />
        </div>

        {/* Results */}
        <div className="lg:col-span-9 space-y-6">
          {paginatedResults.length === 0 ? (
            <div className="p-12 rounded-3xl border border-dashed border-token surface-secondary text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl surface-elevated border border-token flex items-center justify-center mx-auto text-muted-ink">
                <SlidersHorizontal size={20} />
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-ink">
                  No matching software found
                </h2>
                <p className="text-sm text-muted-ink mt-1 max-w-md mx-auto">
                  Try widening your platform, pricing, or rating filters, or clear everything to browse the full marketplace.
                </p>
              </div>
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold cursor-pointer"
              >
                <RotateCcw size={15} />
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                    : 'flex flex-col gap-4'
                }
              >
                {paginatedResults.map((software) => (
                  <SoftwareCard key={software.slug} software={software} view={viewMode} />
                ))}
              </div>

              {hasMore && (
                <div className="pt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="px-6 py-3 rounded-xl border border-token surface-elevated hover:border-[#f97316] text-sm font-semibold text-ink transition-colors cursor-pointer"
                  >
                    Load More Software ({filteredResults.length - paginatedResults.length} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
