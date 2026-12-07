import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CategoryCard from '../components/CategoryCard';
import SoftwareLogo from '../components/SoftwareLogo';

export default function CategoriesPage() {
  const { categories, softwareList } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
          Directory Taxonomy
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Browse Software Categories
        </h1>
        <p className="text-sm sm:text-base text-muted-ink">
          Explore all 12 software disciplines across AI, creative suites, engineering tools, security, and team productivity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>

      {/* Category Spotlight Preview */}
      <div className="space-y-6 pt-6 border-t border-token">
        <h2 className="font-display text-2xl font-extrabold text-ink">
          Tools Inside Every Category
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => {
            const tools = softwareList
              .filter((s) => s.categoryId === cat.id || s.category === cat.name)
              .slice(0, 4);
            return (
              <div
                key={cat.id}
                className="p-6 rounded-2xl border border-token surface-elevated flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display font-bold text-lg text-ink">{cat.name}</h3>
                    <Link
                      to={`/explore?category=${encodeURIComponent(cat.id)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#f97316] hover:underline"
                    >
                      Explore ({cat.count})
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                  <p className="mt-1 text-xs text-muted-ink">{cat.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {tools.map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/software/${tool.slug}`}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-token surface-secondary hover:border-[#f97316] text-xs font-semibold text-ink transition-colors"
                      >
                        <SoftwareLogo software={tool} size="xs" />
                        <span>{tool.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
