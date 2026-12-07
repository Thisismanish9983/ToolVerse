import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ExternalLink,
  GitCompareArrows,
  Globe,
  MessageSquarePlus,
  Minus,
  Monitor,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SoftwareLogo from '../components/SoftwareLogo';
import RatingStars from '../components/RatingStars';
import ReviewCard from '../components/ReviewCard';
import SoftwareCard from '../components/SoftwareCard';
import Modal from '../components/Modal';

export default function SoftwareDetailsPage() {
  const { slug } = useParams();
  const {
    softwareList,
    reviews,
    wishlist,
    compareList,
    toggleWishlist,
    toggleCompare,
    markSoftwareViewed,
    addReview,
    currentUser,
  } = useApp();

  const software = softwareList.find((s) => s.slug === slug);

  const [activeSlide, setActiveSlide] = useState(0);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewDesc, setReviewDesc] = useState('');
  const [reviewerName, setReviewerName] = useState(currentUser?.name || '');

  useEffect(() => {
    setActiveSlide(0);
    if (software) {
      markSoftwareViewed(software.slug);
    }
  }, [slug, software?.slug, markSoftwareViewed]);

  const productReviews = useMemo(
    () => reviews.filter((r) => r.softwareSlug === slug),
    [reviews, slug]
  );

  const similarSoftware = useMemo(() => {
    if (!software) return [];
    const sameCategory = softwareList.filter(
      (s) => s.slug !== software.slug && s.categoryId === software.categoryId
    );
    if (sameCategory.length >= 3) return sameCategory.slice(0, 3);
    const others = softwareList.filter(
      (s) => s.slug !== software.slug && s.categoryId !== software.categoryId
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [software, softwareList]);

  if (!software) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-extrabold text-ink">Software Not Found</h1>
        <p className="text-sm text-muted-ink">
          We could not find a software listing for "{slug}".
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f97316] text-white text-sm font-semibold"
        >
          <ArrowLeft size={16} />
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const isSaved = wishlist.includes(software.slug);
  const isCompared = compareList.includes(software.slug);

  const gallerySlides =
    software.screenshots && software.screenshots.length > 0
      ? software.screenshots.map((src, i) => ({
          type: 'image',
          src,
          title: `${software.name} Preview ${i + 1}`,
          caption: 'Uploaded product screenshot preview',
        }))
      : [
          {
            type: 'mockup',
            title: `${software.name} Core Workspace`,
            caption: `Illustrative preview highlighting ${software.keyFeatures[0] || software.category} (Demo layout)`,
            accentMetric: software.pricingModel,
          },
          {
            type: 'mockup',
            title: `${software.name} Collaboration & Output`,
            caption: `Illustrative preview showcasing ${software.keyFeatures[1] || 'cross-platform workflow'} (Demo layout)`,
            accentMetric: software.platforms.join(' • '),
          },
          {
            type: 'mockup',
            title: `Ideal Use Case Overview`,
            caption: software.bestUseCase,
            accentMetric: software.category,
          },
        ];

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    addReview({
      softwareSlug: software.slug,
      rating: reviewRating,
      title: reviewTitle,
      description: reviewDesc,
      reviewerName: reviewerName || 'Community Member',
    });
    setReviewTitle('');
    setReviewDesc('');
    setReviewRating(5);
    setReviewModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs font-medium text-muted-ink" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-[#f97316]">Home</Link>
        <span>/</span>
        <Link to="/explore" className="hover:text-[#f97316]">Explore</Link>
        <span>/</span>
        <Link
          to={`/explore?category=${encodeURIComponent(software.categoryId)}`}
          className="hover:text-[#f97316]"
        >
          {software.category}
        </Link>
        <span>/</span>
        <span className="text-ink font-semibold">{software.name}</span>
      </nav>

      {/* Hero Product Header */}
      <section className="p-6 sm:p-8 rounded-3xl border border-token surface-elevated shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex items-start gap-5">
            <SoftwareLogo software={software} size="xl" />
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
                  {software.name}
                </h1>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#f97316]/12 text-[#f97316]">
                  {software.pricingModel}
                </span>
                <Link
                  to={`/explore?category=${encodeURIComponent(software.categoryId)}`}
                  className="px-3 py-1 rounded-full text-xs font-medium surface-secondary border border-token text-muted-ink hover:text-ink"
                >
                  {software.category}
                </Link>
              </div>
              <p className="text-sm text-muted-ink">
                Published by <span className="font-semibold text-ink">{software.vendor}</span>
              </p>
              <p className="text-base text-ink max-w-2xl leading-relaxed">
                {software.shortDescription}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <RatingStars
                  rating={software.demoRating}
                  reviewCount={software.demoReviewCount}
                  isDemo
                  size={16}
                />
                <span className="text-xs text-muted-ink inline-flex items-center gap-1">
                  <Monitor size={14} />
                  {software.platforms.join(', ')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <a
              href={software.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm shadow-sm transition-colors"
            >
              Visit Official Website
              <ExternalLink size={16} />
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => toggleWishlist(software.slug, software.name)}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-[#f97316] bg-[#f97316]/10 text-[#f97316]'
                    : 'border-token surface-secondary text-ink hover:border-[#f97316]'
                }`}
              >
                <Bookmark size={14} className={isSaved ? 'fill-[#f97316]' : ''} />
                {isSaved ? 'Saved' : 'Wishlist'}
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(software.slug, software.name)}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  isCompared
                    ? 'border-[#171717] dark:border-white bg-[#171717] text-white dark:bg-white dark:text-[#171717]'
                    : 'border-token surface-secondary text-ink hover:border-[#f97316]'
                }`}
              >
                <GitCompareArrows size={14} />
                {isCompared ? 'Comparing' : 'Compare'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-10">
          {/* Screenshots / Preview Gallery */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-ink">Product Preview & Gallery</h2>
              <span className="text-xs text-muted-ink">
                Slide {activeSlide + 1} of {gallerySlides.length}
              </span>
            </div>

            <div className="rounded-2xl border border-token surface-secondary overflow-hidden">
              {gallerySlides[activeSlide]?.type === 'image' ? (
                <div className="aspect-video bg-neutral-900 flex items-center justify-center">
                  <img
                    src={gallerySlides[activeSlide].src}
                    alt={gallerySlides[activeSlide].title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-video p-6 sm:p-10 bg-[#171717] text-white flex flex-col justify-between relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 rounded-full opacity-25 blur-3xl"
                    style={{ background: 'radial-gradient(circle, #f97316 0%, transparent 70%)' }}
                  />
                  <div className="flex items-center justify-between gap-4 relative">
                    <div className="flex items-center gap-3">
                      <SoftwareLogo software={software} size="sm" />
                      <div>
                        <div className="font-display font-bold text-base">{software.name}</div>
                        <div className="text-xs text-neutral-400">{software.vendor}</div>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-[#f97316] text-xs font-semibold">
                      {gallerySlides[activeSlide].accentMetric}
                    </span>
                  </div>

                  <div className="my-auto py-4 space-y-2 relative">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
                      Illustrative Showcase Frame
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                      {gallerySlides[activeSlide].title}
                    </h3>
                    <p className="text-sm text-neutral-300 max-w-xl">
                      {gallerySlides[activeSlide].caption}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-neutral-400 border-t border-neutral-800 pt-3 relative">
                    <span className="inline-flex items-center gap-1.5">
                      <Globe size={13} className="text-[#f97316]" />
                      {software.officialUrl.replace('https://', '')}
                    </span>
                    <span>Interactive Gallery Preview</span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {gallerySlides.map((slide, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    activeSlide === idx
                      ? 'border-[#f97316] bg-[#f97316]/8'
                      : 'border-token surface-elevated hover:border-[#f97316]/60'
                  }`}
                >
                  <div className="text-xs font-bold text-ink truncate">{slide.title}</div>
                  <div className="text-[11px] text-muted-ink truncate mt-0.5">{slide.caption}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Detailed Description */}
          <section className="p-6 rounded-2xl border border-token surface-elevated space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">About {software.name}</h2>
            <p className="text-sm sm:text-base text-muted-ink leading-relaxed">
              {software.detailedDescription}
            </p>
            <div className="p-4 rounded-xl surface-secondary border border-token">
              <div className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
                Best Use Case
              </div>
              <p className="mt-1 text-sm text-ink">{software.bestUseCase}</p>
            </div>
          </section>

          {/* Key Features + Pros & Cons */}
          <section className="space-y-6">
            <div className="p-6 rounded-2xl border border-token surface-elevated">
              <h2 className="font-display text-xl font-bold text-ink mb-4">Key Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {software.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl surface-secondary border border-token"
                  >
                    <Check size={16} className="text-[#f97316] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-ink">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl border border-token surface-elevated">
                <h3 className="font-display font-bold text-base text-emerald-700 dark:text-emerald-400 mb-3">
                  Pros
                </h3>
                <ul className="space-y-2.5">
                  {software.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl border border-token surface-elevated">
                <h3 className="font-display font-bold text-base text-ink mb-3">Cons & Considerations</h3>
                <ul className="space-y-2.5">
                  {software.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-ink">
                      <Minus size={15} className="text-[#f97316] shrink-0 mt-0.5" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* User Reviews Section */}
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">
                  Community Reviews ({productReviews.length})
                </h2>
                <p className="text-xs text-muted-ink mt-0.5">
                  Initial entries below are clearly marked sample demo data; new reviews you submit save locally.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <MessageSquarePlus size={15} />
                Write a Review
              </button>
            </div>

            {productReviews.length === 0 ? (
              <div className="p-8 rounded-2xl border border-dashed border-token surface-secondary text-center space-y-3">
                <p className="text-sm text-muted-ink">
                  No sample reviews recorded for {software.name} yet. Be the first to add a demo review!
                </p>
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#171717] dark:bg-white text-white dark:text-[#171717] text-xs font-semibold cursor-pointer"
                >
                  Write a Review
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {productReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} showSoftwareLink={false} />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Sidebar: Pricing & Platforms */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl border border-token surface-elevated space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-ink">Pricing Plans</h2>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full surface-secondary border border-token text-muted-ink">
                {software.pricingModel}
              </span>
            </div>

            <div className="p-3 rounded-xl surface-secondary border border-token flex items-start gap-2 text-xs text-muted-ink">
              <ShieldAlert size={14} className="text-[#f97316] shrink-0 mt-0.5" />
              <span>
                Plan summaries below are illustrative. Always verify current pricing on the official website.
              </span>
            </div>

            <div className="space-y-3">
              {software.pricingPlans.map((plan, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-token surface-secondary">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-ink">{plan.name}</span>
                    <span className="text-xs font-bold text-[#f97316]">{plan.price}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-ink">{plan.note}</p>
                </div>
              ))}
            </div>

            <a
              href={software.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-token hover:border-[#f97316] text-xs font-semibold text-ink transition-colors"
            >
              Check Live Pricing on {software.vendor}
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
            <h2 className="font-display font-bold text-lg text-ink">Supported Platforms</h2>
            <div className="flex flex-wrap gap-2">
              {software.platforms.map((platform) => (
                <span
                  key={platform}
                  className="px-3 py-1.5 rounded-xl border border-token surface-secondary text-xs font-semibold text-ink"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#171717] text-white space-y-3 border border-neutral-800">
            <h3 className="font-display font-bold text-base">Compare {software.name}</h3>
            <p className="text-xs text-neutral-400">
              See how {software.name} stacks up against alternatives side by side.
            </p>
            <Link
              to={`/compare?tools=${software.slug},${similarSoftware[0]?.slug || 'claude'}`}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold transition-colors"
            >
              <GitCompareArrows size={14} />
              Compare With Alternatives
            </Link>
          </div>
        </aside>
      </div>

      {/* Similar Software */}
      <section className="pt-8 border-t border-token space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-extrabold text-ink">
            Similar Software Recommendations
          </h2>
          <Link
            to={`/explore?category=${encodeURIComponent(software.categoryId)}`}
            className="text-sm font-semibold text-[#f97316] hover:underline"
          >
            More in {software.category}
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {similarSoftware.map((item) => (
            <SoftwareCard key={item.slug} software={item} />
          ))}
        </div>
      </section>

      {/* Write Review Modal */}
      <Modal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title={`Write a Review for ${software.name}`}
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-ink mb-1.5">
              Your Rating
            </label>
            <RatingStars
              interactive
              rating={reviewRating}
              onChange={setReviewRating}
              size={22}
            />
          </div>

          <div className="tv-field">
            <label htmlFor="detail-reviewer-name" className="block text-xs font-semibold text-ink mb-1">
              Your Name
            </label>
            <input
              id="detail-reviewer-name"
              type="text"
              required
              minLength={2}
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              placeholder="e.g. Jordan Taylor"
              className="tv-input w-full h-10 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Please enter at least 2 characters for your name.</div>
          </div>

          <div className="tv-field">
            <label htmlFor="detail-review-title" className="block text-xs font-semibold text-ink mb-1">
              Review Headline
            </label>
            <input
              id="detail-review-title"
              type="text"
              required
              minLength={5}
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              placeholder="Summarize your experience..."
              className="tv-input w-full h-10 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Please enter a headline of at least 5 characters.</div>
          </div>

          <div className="tv-field">
            <label htmlFor="detail-review-desc" className="block text-xs font-semibold text-ink mb-1">
              Detailed Review
            </label>
            <textarea
              id="detail-review-desc"
              required
              minLength={15}
              rows={4}
              value={reviewDesc}
              onChange={(e) => setReviewDesc(e.target.value)}
              placeholder="Share what worked well, pricing value, or limitations..."
              className="tv-input w-full p-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Please write at least 15 characters describing your experience.</div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setReviewModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-token text-xs font-semibold text-ink cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold cursor-pointer"
            >
              Publish Review
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
