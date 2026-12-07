import React, { useMemo, useState } from 'react';
import { MessageSquarePlus, ShieldAlert, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import RatingStars from '../components/RatingStars';
import ReviewCard from '../components/ReviewCard';

export default function ReviewsPage() {
  const { reviews, softwareList, addReview, currentUser } = useApp();

  const [ratingFilter, setRatingFilter] = useState(0);
  const [softwareFilter, setSoftwareFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  // Write Review Form State
  const [targetSlug, setTargetSlug] = useState(softwareList[0]?.slug || 'chatgpt');
  const [rating, setRating] = useState(5);
  const [reviewerName, setReviewerName] = useState(currentUser?.name || '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const stats = useMemo(() => {
    const total = reviews.length;
    const avg = total
      ? reviews.reduce((acc, r) => acc + Number(r.rating), 0) / total
      : 0;
    const distribution = [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
      const pct = total ? Math.round((count / total) * 100) : 0;
      return { stars, count, pct };
    });
    return { total, avg, distribution };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    const list = reviews.filter((r) => {
      if (ratingFilter > 0 && Math.round(r.rating) !== ratingFilter) return false;
      if (softwareFilter !== 'all' && r.softwareSlug !== softwareFilter) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'helpful') {
        return b.helpfulCount - a.helpfulCount;
      }
      return b.date.localeCompare(a.date);
    });
  }, [reviews, ratingFilter, softwareFilter, sortBy]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    addReview({
      softwareSlug: targetSlug,
      rating,
      title,
      description,
      reviewerName: reviewerName || 'Community Member',
    });
    setTitle('');
    setDescription('');
    setRating(5);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header + Demo Disclosure */}
      <div className="space-y-4 pb-8 border-b border-token">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f97316]/12 text-[#f97316] text-xs font-bold">
          <ShieldAlert size={14} />
          Demo & Community Review Space — Initial seed reviews are marked as sample demo content
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Software Reviews & Ratings
        </h1>
        <p className="text-sm sm:text-base text-muted-ink max-w-2xl">
          Browse sample product evaluations, filter by star rating, vote on helpful insights, or publish your own review locally.
        </p>
      </div>

      {/* Rating Summary + Write a Review Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Stats + Filter + List */}
        <div className="lg:col-span-7 space-y-6">
          {/* Overall Stats Card */}
          <div className="p-6 rounded-2xl border border-token surface-elevated grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-4 text-center sm:border-r border-token sm:pr-6 space-y-1.5">
              <div className="font-display text-5xl font-extrabold text-ink tabular-nums">
                {stats.avg.toFixed(1)}
              </div>
              <RatingStars rating={stats.avg} showValue={false} size={16} />
              <div className="text-xs text-muted-ink">
                Across {stats.total} reviews (demo + local)
              </div>
            </div>

            <div className="sm:col-span-8 space-y-2">
              {stats.distribution.map((row) => (
                <button
                  key={row.stars}
                  type="button"
                  onClick={() =>
                    setRatingFilter((prev) => (prev === row.stars ? 0 : row.stars))
                  }
                  className="w-full flex items-center gap-3 text-xs group cursor-pointer"
                >
                  <span className="w-12 text-left font-semibold text-ink inline-flex items-center gap-1">
                    {row.stars}
                    <Star size={12} className="text-[#f97316] fill-[#f97316]" />
                  </span>
                  <div className="flex-1 h-2.5 rounded-full surface-secondary overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        ratingFilter === row.stars ? 'bg-[#171717] dark:bg-white' : 'bg-[#f97316]'
                      }`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-muted-ink tabular-nums">
                    {row.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Filter & Sort Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl border border-token surface-secondary">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={softwareFilter}
                onChange={(e) => setSoftwareFilter(e.target.value)}
                aria-label="Filter reviews by software"
                className="h-9 px-3 rounded-xl border border-token surface-elevated text-xs font-semibold text-ink focus:outline-none focus:border-[#f97316]"
              >
                <option value="all">All Software</option>
                {softwareList.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>

              {[0, 5, 4, 3].map((stars) => (
                <button
                  key={stars}
                  type="button"
                  onClick={() => setRatingFilter(stars)}
                  className={`h-9 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    ratingFilter === stars
                      ? 'border-[#f97316] bg-[#f97316] text-white'
                      : 'border-token surface-elevated text-ink hover:border-[#f97316]'
                  }`}
                >
                  {stars === 0 ? 'All Stars' : `${stars} Stars`}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort reviews"
              className="h-9 px-3 rounded-xl border border-token surface-elevated text-xs font-semibold text-ink focus:outline-none focus:border-[#f97316]"
            >
              <option value="recent">Most Recent</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>

          {/* Review Cards */}
          {filteredReviews.length === 0 ? (
            <div className="p-10 rounded-2xl border border-dashed border-token surface-secondary text-center space-y-2">
              <p className="font-semibold text-ink">No reviews match the current filter</p>
              <button
                type="button"
                onClick={() => {
                  setRatingFilter(0);
                  setSoftwareFilter('all');
                }}
                className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
              >
                Reset review filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}
        </div>

        {/* Right: Write a Review Form */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <form
            onSubmit={handleSubmit}
            className="p-6 rounded-3xl border border-token surface-elevated shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-token">
              <div className="w-9 h-9 rounded-xl bg-[#f97316]/12 text-[#f97316] flex items-center justify-center">
                <MessageSquarePlus size={18} />
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-ink">Write a Review</h2>
                <p className="text-xs text-muted-ink">Saved locally in your browser session</p>
              </div>
            </div>

            <div>
              <label htmlFor="review-software" className="block text-xs font-semibold text-ink mb-1.5">
                Select Software
              </label>
              <select
                id="review-software"
                value={targetSlug}
                onChange={(e) => setTargetSlug(e.target.value)}
                required
                className="w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
              >
                {softwareList.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name} — {item.category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-ink mb-1.5">Star Rating</span>
              <RatingStars interactive rating={rating} onChange={setRating} size={22} />
            </div>

            <div className="tv-field">
              <label htmlFor="review-author" className="block text-xs font-semibold text-ink mb-1.5">
                Your Name
              </label>
              <input
                id="review-author"
                type="text"
                required
                minLength={2}
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g. Alex Rivera"
                className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
              />
              <div className="tv-field-error">Please enter your name (at least 2 characters).</div>
            </div>

            <div className="tv-field">
              <label htmlFor="review-title" className="block text-xs font-semibold text-ink mb-1.5">
                Review Title
              </label>
              <input
                id="review-title"
                type="text"
                required
                minLength={5}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Headline summarizing your takeaway"
                className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
              />
              <div className="tv-field-error">Title must be at least 5 characters long.</div>
            </div>

            <div className="tv-field">
              <label htmlFor="review-body" className="block text-xs font-semibold text-ink mb-1.5">
                Review Description
              </label>
              <textarea
                id="review-body"
                required
                minLength={15}
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What do you like or dislike about this tool?"
                className="tv-input w-full p-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
              />
              <div className="tv-field-error">Description must be at least 15 characters long.</div>
            </div>

            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
