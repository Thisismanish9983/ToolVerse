import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { useApp } from '../context/AppContext';
import SoftwareCard from '../components/SoftwareCard';

const BLOG_CATEGORIES = [
  'All',
  'Best AI Tools',
  'Best Free Software',
  'Software Comparisons',
  'Productivity Tips',
  'Software Tutorials',
  'Latest Software Updates',
];

export default function BlogPage() {
  const { slug } = useParams();
  const { softwareList } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');

  const activePost = useMemo(
    () => (slug ? BLOG_POSTS.find((p) => p.slug === slug) : null),
    [slug]
  );

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  if (slug && activePost) {
    const relatedTools = activePost.relatedSlugs
      .map((s) => softwareList.find((item) => item.slug === s))
      .filter(Boolean);

    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-ink hover:text-[#f97316]"
        >
          <ArrowLeft size={14} />
          Back to Editorial Blog
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#f97316]/12 text-[#f97316] font-bold">
              {activePost.category}
            </span>
            <span className="inline-flex items-center gap-1 text-muted-ink">
              <Calendar size={13} />
              {activePost.date}
            </span>
            <span className="inline-flex items-center gap-1 text-muted-ink">
              <Clock size={13} />
              {activePost.readTime}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
            {activePost.title}
          </h1>
          <p className="text-base text-muted-ink leading-relaxed">{activePost.excerpt}</p>
          <div className="pt-2 text-xs text-muted-ink">
            By <strong className="text-ink">{activePost.author}</strong> — {activePost.authorRole}
          </div>
        </header>

        <figure className="rounded-3xl border border-token overflow-hidden surface-elevated shadow-sm">
          <div className="aspect-video w-full overflow-hidden surface-secondary">
            <img
              src={activePost.coverImage}
              alt={activePost.coverAlt}
              className="w-full h-full object-cover"
            />
          </div>
          {activePost.imageCaption && (
            <figcaption className="px-6 py-3.5 text-xs text-muted-ink border-t border-token flex items-center justify-between gap-4">
              <span>{activePost.imageCaption}</span>
              <span className="font-semibold text-[#f97316] shrink-0">{activePost.accentTag}</span>
            </figcaption>
          )}
        </figure>

        <div className="space-y-5 text-base text-ink leading-relaxed">
          {activePost.content.map((para, idx) => (
            <p key={idx} className="text-muted-ink">
              {para}
            </p>
          ))}
        </div>

        {relatedTools.length > 0 && (
          <section className="pt-8 border-t border-token space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-ink">
              Tools Mentioned in This Guide
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedTools.map((tool) => (
                <SoftwareCard key={tool.slug} software={tool} />
              ))}
            </div>
          </section>
        )}
      </article>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
          ToolVerse Editorial
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Software Guides, Comparisons & Tutorials
        </h1>
        <p className="text-sm sm:text-base text-muted-ink">
          Curated playbooks covering AI tools, free software stacks, productivity workflows, and latest industry releases.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'border-[#f97316] bg-[#f97316] text-white'
                : 'border-token surface-elevated text-ink hover:border-[#f97316]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="group rounded-2xl border border-token surface-elevated overflow-hidden flex flex-col justify-between hover:border-[#f97316]/60 hover:-translate-y-0.5 transition-all shadow-2xs hover:shadow-md"
          >
            <div>
              {/* Crisp 16:9 Related Blog Thumbnail Image */}
              <Link
                to={`/blog/${post.slug}`}
                className="block aspect-video relative overflow-hidden border-b border-token surface-secondary"
              >
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#f97316] text-white shadow-sm">
                    {post.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#171717]/85 text-white backdrop-blur-xs">
                    {post.readTime}
                  </span>
                </div>
              </Link>

              <div className="p-5 space-y-2.5">
                <div className="text-xs text-muted-ink">{post.date}</div>
                <Link to={`/blog/${post.slug}`}>
                  <h2 className="font-display font-bold text-lg text-ink group-hover:text-[#f97316] transition-colors leading-snug">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-sm text-muted-ink line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-token flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">{post.author}</span>
              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-[#f97316] hover:underline"
              >
                Read article
                <ArrowRight size={13} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
