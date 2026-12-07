import React from 'react';
import { Link } from 'react-router-dom';
import { ThumbsUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import RatingStars from './RatingStars';

export default function ReviewCard({ review, showSoftwareLink = true }) {
  const { helpfulVotes, toggleHelpful } = useApp();
  const isHelpful = helpfulVotes.includes(review.id);

  return (
    <article className="p-5 rounded-2xl border border-token surface-elevated flex flex-col justify-between gap-4 shadow-2xs">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <RatingStars rating={review.rating} showValue={false} size={14} />
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full surface-secondary border border-token text-muted-ink">
              {review.isDemo ? 'Sample Demo Review' : 'Your Session Review'}
            </span>
          </div>
          <time className="text-xs text-muted-ink" dateTime={review.date}>
            {review.date}
          </time>
        </div>

        <h3 className="mt-3 font-display font-bold text-base text-ink leading-snug">
          {review.title}
        </h3>

        <p className="mt-2 text-sm text-muted-ink leading-relaxed">
          {review.description}
        </p>
      </div>

      <div className="pt-3 border-t border-token flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#171717] dark:bg-white text-white dark:text-[#171717] flex items-center justify-center text-xs font-bold">
            {review.reviewerName.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="text-xs font-semibold text-ink">{review.reviewerName}</div>
            <div className="text-[11px] text-muted-ink">
              {showSoftwareLink ? (
                <>
                  on{' '}
                  <Link
                    to={`/software/${review.softwareSlug}`}
                    className="font-semibold text-[#f97316] hover:underline"
                  >
                    {review.softwareName}
                  </Link>
                </>
              ) : (
                review.reviewerRole
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleHelpful(review.id)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
            isHelpful
              ? 'border-[#f97316] bg-[#f97316]/10 text-[#f97316]'
              : 'border-token surface-secondary text-muted-ink hover:text-ink hover:border-[#f97316]'
          }`}
          aria-pressed={isHelpful}
        >
          <ThumbsUp size={13} />
          Helpful ({review.helpfulCount})
        </button>
      </div>
    </article>
  );
}
