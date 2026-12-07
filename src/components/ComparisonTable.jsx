import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ExternalLink, Minus, X } from 'lucide-react';
import SoftwareLogo from './SoftwareLogo';
import RatingStars from './RatingStars';

export default function ComparisonTable({ items, onRemove }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-token surface-elevated shadow-sm">
      <table className="w-full min-w-[680px] border-collapse text-left">
        <thead>
          <tr className="border-b border-token surface-secondary">
            <th className="w-48 p-5 align-top text-xs font-semibold uppercase tracking-wider text-muted-ink">
              Comparison Matrix
              <span className="block mt-1 font-normal normal-case text-[11px]">
                Ratings & ease scores are sample demo data
              </span>
            </th>
            {items.map((item) => (
              <th key={item.slug} className="p-5 align-top border-l border-token min-w-[220px]">
                <div className="flex items-start justify-between gap-2">
                  <Link to={`/software/${item.slug}`} className="flex items-center gap-3 group">
                    <SoftwareLogo software={item} size="md" />
                    <div>
                      <div className="font-display font-bold text-base text-ink group-hover:text-[#f97316] transition-colors">
                        {item.name}
                      </div>
                      <div className="text-xs font-normal text-muted-ink">{item.category}</div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => onRemove(item.slug, item.name)}
                    className="w-7 h-7 rounded-lg border border-token surface-elevated flex items-center justify-center text-muted-ink hover:text-ink hover:border-[#f97316] transition-colors cursor-pointer"
                    aria-label={`Remove ${item.name} from comparison`}
                  >
                    <X size={14} />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-color)] text-sm">
          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary">Overall Rating (Demo)</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token">
                <RatingStars rating={item.demoRating} reviewCount={item.demoReviewCount} isDemo />
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary">Pricing Model</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token">
                <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-[#f97316]/12 text-[#f97316]">
                  {item.pricingModel}
                </span>
                <p className="mt-1.5 text-xs text-muted-ink">
                  {item.pricingPlans?.[0]?.price || 'Check official website'}
                </p>
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary">Free Plan Available</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token">
                {item.freePlanAvailable ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <Check size={15} /> Yes, free tier available
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-ink">
                    <Minus size={15} /> Paid / trial only
                  </span>
                )}
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary">Ease of Use (Demo)</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token">
                <div className="flex items-center gap-2.5">
                  <div className="flex-1 h-2 rounded-full surface-subtle overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#f97316]"
                      style={{ width: `${(item.demoEaseOfUse / 5) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold tabular-nums text-ink">
                    {item.demoEaseOfUse}/5
                  </span>
                </div>
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary align-top">Key Features</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token align-top">
                <ul className="space-y-1.5">
                  {item.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-ink">
                      <Check size={14} className="text-[#f97316] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary align-top">Supported Platforms</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token align-top">
                <div className="flex flex-wrap gap-1.5">
                  {item.platforms.map((p) => (
                    <span
                      key={p}
                      className="px-2 py-0.5 rounded-md text-xs font-medium surface-secondary border border-token text-ink"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary align-top">Pros</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token align-top">
                <ul className="space-y-1.5">
                  {item.pros.map((pro, idx) => (
                    <li key={idx} className="text-xs text-emerald-700 dark:text-emerald-400">
                      + {pro}
                    </li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary align-top">Cons</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token align-top">
                <ul className="space-y-1.5">
                  {item.cons.map((con, idx) => (
                    <li key={idx} className="text-xs text-muted-ink">
                      - {con}
                    </li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary align-top">Best Use Case</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token align-top text-xs leading-relaxed text-ink">
                {item.bestUseCase}
              </td>
            ))}
          </tr>

          <tr>
            <td className="p-4 font-semibold text-ink surface-secondary">Official Website</td>
            {items.map((item) => (
              <td key={item.slug} className="p-4 border-l border-token">
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold transition-colors"
                >
                  Visit {item.name}
                  <ExternalLink size={13} />
                </a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
