import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  GitCompareArrows,
  Mail,
  PlusCircle,
  Sparkles,
  Star,
  Clock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRESET_COMPARISONS } from '../data/softwareData';
import SearchBar from '../components/SearchBar';
import SoftwareCard from '../components/SoftwareCard';
import CategoryCard from '../components/CategoryCard';
import ReviewCard from '../components/ReviewCard';
import SoftwareLogo from '../components/SoftwareLogo';

export default function HomePage() {
  const { softwareList, categories, reviews, recentlyViewed, addToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const featuredSoftware = useMemo(
    () => softwareList.filter((s) => s.featured).slice(0, 6),
    [softwareList]
  );

  const trendingSoftware = useMemo(
    () => softwareList.filter((s) => s.trending).slice(0, 4),
    [softwareList]
  );

  const topRatedSoftware = useMemo(
    () =>
      [...softwareList]
        .sort((a, b) => b.demoRating - a.demoRating || b.demoReviewCount - a.demoReviewCount)
        .slice(0, 4),
    [softwareList]
  );

  const recentlyAddedSoftware = useMemo(
    () =>
      [...softwareList]
        .sort((a, b) => b.releaseOrder - a.releaseOrder)
        .slice(0, 4),
    [softwareList]
  );

  const latestReviews = useMemo(() => reviews.slice(0, 3), [reviews]);

  const recentVisitedItems = useMemo(
    () =>
      recentlyViewed
        .map((slug) => softwareList.find((s) => s.slug === slug))
        .filter(Boolean)
        .slice(0, 4),
    [recentlyViewed, softwareList]
  );

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setNewsletterSubmitted(true);
    addToast(`Subscribed ${newsletterEmail} to ToolVerse Weekly`, 'success');
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* A. Hero Section */}
      <section className="relative overflow-hidden border-b border-token surface-secondary">
        {/* Decorative warm geometric backdrop (zero blue/purple) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-8%] w-[460px] h-[460px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #f97316 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 left-[-10%] w-[380px] h-[380px] rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #171717 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-token surface-elevated text-xs font-semibold text-ink shadow-2xs">
                <Sparkles size={14} className="text-[#f97316]" />
                <span>{softwareList.length} Real Software Products • 12 Curated Categories</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-ink leading-[1.08]">
                Discover the Best Software for Your{' '}
                <span className="text-[#f97316]">Next Big Idea</span>
              </h1>

              <p className="text-base sm:text-lg text-muted-ink max-w-2xl leading-relaxed">
                ToolVerse helps founders, creators, and engineering teams explore trusted software, compare features side by side, read community reviews, and jump straight to official websites.
              </p>

              <div className="max-w-2xl">
                <SearchBar
                  size="lg"
                  placeholder="Search software, AI tools, productivity apps..."
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  Explore Software
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-token surface-elevated hover:border-[#f97316] text-ink font-semibold text-sm transition-colors"
                >
                  <PlusCircle size={16} className="text-[#f97316]" />
                  Submit Your Software
                </Link>
              </div>
            </div>

            {/* Decorative interactive UI showcase panel */}
            <div className="lg:col-span-5">
              <div className="p-6 rounded-3xl border border-token surface-elevated shadow-xl space-y-5">
                <div className="flex items-center justify-between border-b border-token pb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#f97316]">
                      Live Marketplace Pulse
                    </span>
                    <h2 className="font-display font-bold text-lg text-ink">
                      Popular Comparisons
                    </h2>
                  </div>
                  <Link
                    to="/compare"
                    className="text-xs font-semibold text-muted-ink hover:text-[#f97316] inline-flex items-center gap-1"
                  >
                    Open Compare
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="space-y-3">
                  {PRESET_COMPARISONS.slice(0, 3).map((preset) => {
                    const left = softwareList.find((s) => s.slug === preset.slugs[0]);
                    const right = softwareList.find((s) => s.slug === preset.slugs[1]);
                    if (!left || !right) return null;
                    return (
                      <Link
                        key={preset.id}
                        to={`/compare?tools=${preset.slugs.join(',')}`}
                        className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-token surface-secondary hover:border-[#f97316] transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <SoftwareLogo software={left} size="sm" />
                          <span className="text-xs font-bold text-muted-ink">vs</span>
                          <SoftwareLogo software={right} size="sm" />
                          <div className="min-w-0 pl-1">
                            <p className="text-sm font-semibold text-ink group-hover:text-[#f97316] truncate transition-colors">
                              {preset.label}
                            </p>
                            <p className="text-[11px] text-muted-ink">{preset.subtitle}</p>
                          </div>
                        </div>
                        <GitCompareArrows
                          size={16}
                          className="text-muted-ink group-hover:text-[#f97316] shrink-0 transition-colors"
                        />
                      </Link>
                    );
                  })}
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-token text-center">
                  <div className="p-2.5 rounded-xl surface-secondary">
                    <div className="font-display font-extrabold text-lg text-ink tabular-nums">
                      {softwareList.length}+
                    </div>
                    <div className="text-[11px] text-muted-ink">Real Tools</div>
                  </div>
                  <div className="p-2.5 rounded-xl surface-secondary">
                    <div className="font-display font-extrabold text-lg text-[#f97316] tabular-nums">
                      {categories.length}
                    </div>
                    <div className="text-[11px] text-muted-ink">Categories</div>
                  </div>
                  <div className="p-2.5 rounded-xl surface-secondary">
                    <div className="font-display font-extrabold text-lg text-ink tabular-nums">
                      3-Way
                    </div>
                    <div className="text-[11px] text-muted-ink">Compare</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Viewed Strip (if any) */}
      {recentVisitedItems.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="p-4 rounded-2xl border border-token surface-secondary flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-ink">
              <Clock size={14} className="text-[#f97316]" />
              Recently Viewed
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {recentVisitedItems.map((item) => (
                <Link
                  key={item.slug}
                  to={`/software/${item.slug}`}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-token surface-elevated hover:border-[#f97316] text-xs font-semibold text-ink transition-colors"
                >
                  <SoftwareLogo software={item} size="xs" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* B. Featured Software */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
              Editor’s Selection
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mt-1">
              Featured Software
            </h2>
            <p className="text-sm text-muted-ink mt-1">
              Standout platforms across AI, design, engineering, and productivity.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f97316] hover:text-[#ea580c]"
          >
            View all software
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSoftware.map((software) => (
            <SoftwareCard key={software.slug} software={software} />
          ))}
        </div>
      </section>

      {/* C. Trending Software */}
      <section className="border-y border-token surface-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#f97316]/12 text-[#f97316] flex items-center justify-center shrink-0 mt-0.5">
                <Flame size={20} />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                  Trending Software
                </h2>
                <p className="text-sm text-muted-ink mt-1">
                  Popular and frequently explored products across ToolVerse.
                </p>
              </div>
            </div>
            <Link
              to="/explore?sort=popular"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-[#f97316]"
            >
              Explore trending
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trendingSoftware.map((software) => (
              <SoftwareCard key={software.slug} software={software} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Popular Categories (All 12) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
              Browse by Discipline
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mt-1">
              Popular Categories
            </h2>
            <p className="text-sm text-muted-ink mt-1">
              Explore 12 specialized software categories tailored to every workflow.
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f97316] hover:text-[#ea580c]"
          >
            All categories overview
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* E. Top Rated & F. Recently Added */}
      <section className="border-y border-token surface-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Top Rated */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#f97316]/12 text-[#f97316] flex items-center justify-center shrink-0 mt-0.5">
                  <Award size={20} />
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                    Top Rated Software
                  </h2>
                  <p className="text-sm text-muted-ink mt-1">
                    Highest rated listings based on sample demo marketplace scores.
                  </p>
                </div>
              </div>
              <Link
                to="/explore?sort=rating"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-[#f97316]"
              >
                See top rated
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {topRatedSoftware.map((software) => (
                <SoftwareCard key={software.slug} software={software} />
              ))}
            </div>
          </div>

          {/* Recently Added */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl border border-token surface-elevated text-ink flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles size={20} className="text-[#f97316]" />
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                    Recently Added
                  </h2>
                  <p className="text-sm text-muted-ink mt-1">
                    Freshly indexed software products added to the ToolVerse catalog.
                  </p>
                </div>
              </div>
              <Link
                to="/explore?sort=newest"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-[#f97316]"
              >
                See newest
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recentlyAddedSoftware.map((software) => (
                <SoftwareCard key={software.slug} software={software} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. Compare Software Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl bg-[#171717] text-white p-8 sm:p-12 lg:p-14 border border-neutral-800 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #f97316 0%, transparent 70%)' }}
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#f97316] text-xs font-bold uppercase tracking-wider">
                <GitCompareArrows size={14} />
                Side-by-Side Matrix
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                Not sure which tool fits your stack? Compare up to 3 products instantly.
              </h2>
              <p className="text-neutral-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Evaluate pricing models, free plan availability, supported operating systems, key features, pros, cons, and best use cases across any category.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm transition-colors"
                >
                  Launch Comparison Tool
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {PRESET_COMPARISONS.slice(0, 4).map((preset) => (
                <Link
                  key={preset.id}
                  to={`/compare?tools=${preset.slugs.join(',')}`}
                  className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-[#f97316] transition-colors group"
                >
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#f97316] transition-colors">
                      {preset.label}
                    </div>
                    <div className="text-xs text-neutral-400">{preset.subtitle}</div>
                  </div>
                  <ArrowRight size={16} className="text-neutral-500 group-hover:text-[#f97316]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. Latest Reviews (clearly marked demo data) */}
      <section className="border-t border-token surface-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full surface-elevated border border-token text-[11px] font-semibold text-muted-ink mb-2">
                <Star size={12} className="text-[#f97316] fill-[#f97316]" />
                Sample Demo Reviews (Illustrative Layout)
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                Latest Reviews
              </h2>
              <p className="text-sm text-muted-ink mt-1">
                Explore sample review cards or submit your own feedback locally in the Reviews hub.
              </p>
            </div>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f97316] hover:text-[#ea580c]"
            >
              Read & write reviews
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* I. Newsletter Subscription */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl border border-token surface-elevated p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-sm">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f97316]">
              <Mail size={14} />
              ToolVerse Weekly Dispatch
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Stay ahead of new software releases & deep comparisons
            </h2>
            <p className="text-sm text-muted-ink">
              Get a concise Friday digest featuring trending AI tools, free alternatives, and hands-on workflow guides.
            </p>
          </div>

          <form
            onSubmit={handleNewsletterSubmit}
            className="w-full lg:w-auto lg:min-w-[420px] space-y-2"
            noValidate={false}
          >
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="flex-1 tv-field">
                <label htmlFor="home-newsletter-email" className="visually-hidden">
                  Email address
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterSubmitted) setNewsletterSubmitted(false);
                  }}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="tv-input w-full h-12 px-4 rounded-xl border border-token surface-secondary text-sm text-ink placeholder:text-muted-ink focus:outline-none focus:border-[#f97316]"
                />
                <div className="tv-field-error">
                  Please enter a valid email address (e.g. you@company.com).
                </div>
              </div>
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm shrink-0 transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </div>
            {newsletterSubmitted && (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={14} />
                Thanks! Your demo subscription is confirmed.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
