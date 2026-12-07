import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SoftwareLogo from './SoftwareLogo';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search software, AI tools, productivity apps...',
  size = 'md',
  showSuggestions = true,
  autoFocus = false,
  className = '',
}) {
  const { softwareList, categories } = useApp();
  const navigate = useNavigate();
  const [internalQuery, setInternalQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const containerRef = useRef(null);

  const query = value !== undefined ? value : internalQuery;
  const setQuery = (val) => {
    if (onChange) onChange(val);
    else setInternalQuery(val);
  };

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !showSuggestions) return { software: [], categories: [] };
    const matchedSoftware = softwareList
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q) ||
          s.vendor.toLowerCase().includes(q)
      )
      .slice(0, 5);
    const matchedCats = categories
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 3);
    return { software: matchedSoftware, categories: matchedCats };
  }, [query, softwareList, categories, showSuggestions]);

  const hasSuggestions =
    focused &&
    showSuggestions &&
    query.trim().length > 0 &&
    (suggestions.software.length > 0 || suggestions.categories.length > 0);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFocused(false);
    if (onSubmit) {
      onSubmit(query);
    } else {
      navigate(`/explore?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const isLg = size === 'lg';

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleFormSubmit} className="relative flex items-center">
        <Search
          size={isLg ? 20 : 17}
          className="absolute left-4 text-muted-ink pointer-events-none"
        />
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className={`w-full border border-token surface-elevated text-ink placeholder:text-muted-ink focus:outline-none focus:border-[#f97316] transition-colors ${
            isLg
              ? 'h-14 pl-12 pr-36 rounded-2xl text-base shadow-sm'
              : 'h-11 pl-10 pr-10 rounded-xl text-sm'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className={`absolute ${isLg ? 'right-32' : 'right-3'} p-1 text-muted-ink hover:text-ink cursor-pointer`}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
        {isLg && (
          <button
            type="submit"
            className="absolute right-2 h-10 px-5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            Search
            <ArrowRight size={15} />
          </button>
        )}
      </form>

      {hasSuggestions && (
        <div className="absolute left-0 right-0 mt-2 rounded-2xl border border-token surface-elevated shadow-2xl overflow-hidden z-40">
          {suggestions.software.length > 0 && (
            <div className="p-2">
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-ink">
                Software Matches
              </div>
              {suggestions.software.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setFocused(false);
                    navigate(`/software/${item.slug}`);
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-[#f7f7f5] dark:hover:bg-[#242424] text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SoftwareLogo software={item} size="xs" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">{item.name}</p>
                      <p className="text-xs text-muted-ink truncate">{item.category}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full border border-token text-muted-ink shrink-0">
                    {item.pricingModel}
                  </span>
                </button>
              ))}
            </div>
          )}

          {suggestions.categories.length > 0 && (
            <div className="p-2 border-t border-token surface-secondary">
              <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-ink">
                Categories
              </div>
              <div className="flex flex-wrap gap-1.5 px-2 pb-1">
                {suggestions.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setFocused(false);
                      navigate(`/explore?category=${encodeURIComponent(cat.id)}`);
                    }}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-token surface-elevated text-ink hover:border-[#f97316] transition-colors cursor-pointer"
                  >
                    {cat.name} ({cat.count})
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
