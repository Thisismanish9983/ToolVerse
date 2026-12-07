import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, GitCompareArrows, ExternalLink, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SoftwareLogo from './SoftwareLogo';
import RatingStars from './RatingStars';

const PRICING_BADGE_STYLE = {
  Free: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
  'Open Source': 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
  Freemium: 'bg-[#f97316]/10 text-[#ea580c] dark:text-[#fb923c] border-[#f97316]/25',
  Paid: 'bg-neutral-500/10 text-ink border-token',
};

export default function SoftwareCard({ software, view = 'grid' }) {
  const { wishlist, compareList, toggleWishlist, toggleCompare } = useApp();
  const isSaved = wishlist.includes(software.slug);
  const isCompared = compareList.includes(software.slug);
  const pricingBadgeClass =
    PRICING_BADGE_STYLE[software.pricingModel] || 'surface-secondary text-ink border-token';

  if (view === 'list') {
    return (
      <article className="group flex flex-col md:flex-row md:items-center justify-between gap-5 p-5 rounded-2xl border border-token surface-elevated hover:border-[#f97316]/60 transition-all duration-200 shadow-2xs hover:shadow-md">
        <div className="flex items-start gap-4 min-w-0 flex-1">
          <Link to={`/software/${software.slug}`} className="shrink-0">
            <SoftwareLogo software={software} size="lg" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/software/${software.slug}`}
                className="font-display font-bold text-lg text-ink hover:text-[#f97316] transition-colors"
              >
                {software.name}
              </Link>
              <span className="text-xs text-muted-ink">by {software.vendor}</span>
              <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${pricingBadgeClass}`}>
                {software.pricingModel}
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full surface-secondary border border-token text-muted-ink">
                {software.category}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-muted-ink line-clamp-2">
              {software.shortDescription}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <RatingStars
                rating={software.demoRating}
                reviewCount={software.demoReviewCount}
                isDemo
              />
              <span className="text-xs text-muted-ink">
                Platforms: {software.platforms.slice(0, 4).join(', ')}
                {software.platforms.length > 4 ? ` +${software.platforms.length - 4}` : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap md:flex-nowrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => toggleWishlist(software.slug, software.name)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              isSaved
                ? 'border-[#f97316] bg-[#f97316]/10 text-[#f97316]'
                : 'border-token surface-secondary text-ink hover:border-[#f97316]'
            }`}
            aria-pressed={isSaved}
            title={isSaved ? 'Saved in Wishlist' : 'Save to Wishlist'}
          >
            <Bookmark size={14} className={isSaved ? 'fill-[#f97316]' : ''} />
            {isSaved ? 'Saved' : 'Wishlist'}
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(software.slug, software.name)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              isCompared
                ? 'border-[#171717] dark:border-white bg-[#171717] text-white dark:bg-white dark:text-[#171717]'
                : 'border-token surface-secondary text-ink hover:border-[#f97316]'
            }`}
            aria-pressed={isCompared}
          >
            <GitCompareArrows size={14} />
            {isCompared ? 'Comparing' : 'Compare'}
          </button>

          <Link
            to={`/software/${software.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold transition-colors"
          >
            View Details
            <ArrowRight size={14} />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between p-5 rounded-2xl border border-token surface-elevated hover:border-[#f97316]/60 hover:-translate-y-0.5 transition-all duration-200 shadow-2xs hover:shadow-lg">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link to={`/software/${software.slug}`} className="flex items-center gap-3.5 min-w-0">
            <SoftwareLogo software={software} size="md" />
            <div className="min-w-0">
              <h3 className="font-display font-bold text-base text-ink group-hover:text-[#f97316] transition-colors truncate">
                {software.name}
              </h3>
              <p className="text-xs text-muted-ink truncate">{software.vendor}</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => toggleWishlist(software.slug, software.name)}
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
              isSaved
                ? 'border-[#f97316] bg-[#f97316]/10 text-[#f97316]'
                : 'border-token surface-secondary text-muted-ink hover:text-ink hover:border-[#f97316]'
            }`}
            aria-label={isSaved ? `Remove ${software.name} from wishlist` : `Save ${software.name} to wishlist`}
            aria-pressed={isSaved}
            title={isSaved ? 'Saved to Wishlist' : 'Save to Wishlist'}
          >
            <Bookmark size={14} className={isSaved ? 'fill-[#f97316]' : ''} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full surface-secondary border border-token text-muted-ink">
            {software.category}
          </span>
          <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${pricingBadgeClass}`}>
            {software.pricingModel}
          </span>
        </div>

        <p className="mt-3 text-sm text-muted-ink leading-relaxed line-clamp-2 min-h-[2.6rem]">
          {software.shortDescription}
        </p>

        <div className="mt-4 pt-3 border-t border-token flex items-center justify-between gap-2">
          <RatingStars
            rating={software.demoRating}
            reviewCount={software.demoReviewCount}
            isDemo
            size={14}
          />
          <a
            href={software.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-muted-ink hover:text-[#f97316] inline-flex items-center gap-1 transition-colors"
            title={`Visit ${software.name} official website`}
          >
            Site
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Link
          to={`/software/${software.slug}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#171717] dark:bg-white text-white dark:text-[#171717] hover:bg-[#f97316] hover:text-white dark:hover:bg-[#f97316] dark:hover:text-white text-xs font-semibold transition-colors"
        >
          View Details
        </Link>

        <button
          type="button"
          onClick={() => toggleCompare(software.slug, software.name)}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
            isCompared
              ? 'border-[#f97316] bg-[#f97316] text-white'
              : 'border-token surface-secondary text-ink hover:border-[#f97316]'
          }`}
          aria-pressed={isCompared}
          title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
        >
          <GitCompareArrows size={14} />
          {isCompared ? 'Added' : 'Compare'}
        </button>
      </div>
    </article>
  );
}
