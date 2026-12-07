import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({
  rating = 0,
  size = 15,
  showValue = true,
  reviewCount,
  isDemo = true,
  interactive = false,
  onChange,
}) {
  const rounded = Math.round(rating * 2) / 2;

  if (interactive) {
    return (
      <div className="inline-flex items-center gap-1" role="radiogroup" aria-label="Star rating">
        {[1, 2, 3, 4, 5].map((star) => {
          const active = star <= rating;
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange?.(star)}
              className="p-1 rounded-md transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
              aria-label={`Rate ${star} out of 5 stars`}
              aria-checked={rating === star}
              role="radio"
            >
              <Star
                size={size}
                className={active ? 'text-[#f97316] fill-[#f97316]' : 'text-neutral-300 dark:text-neutral-600'}
              />
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 flex-wrap">
      <div className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.floor(rounded);
          const half = !filled && star - 0.5 <= rounded;
          return (
            <Star
              key={star}
              size={size}
              className={
                filled || half
                  ? 'text-[#f97316] fill-[#f97316]'
                  : 'text-neutral-300 dark:text-neutral-700'
              }
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs font-semibold text-ink tabular-nums">
          {Number(rating).toFixed(1)}
        </span>
      )}
      {typeof reviewCount === 'number' && (
        <span className="text-xs text-muted-ink tabular-nums">
          ({reviewCount.toLocaleString()}{isDemo ? ' demo' : ''})
        </span>
      )}
    </div>
  );
}
