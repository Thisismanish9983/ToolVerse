import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Palette,
  Clapperboard,
  Code2,
  TrendingUp,
  KanbanSquare,
  Layers,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  MessageSquare,
  BarChart3,
  ArrowUpRight,
} from 'lucide-react';

const ICON_MAP = {
  Sparkles,
  Palette,
  Clapperboard,
  Code2,
  TrendingUp,
  KanbanSquare,
  Layers,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  MessageSquare,
  BarChart3,
};

export default function CategoryCard({ category }) {
  const Icon = ICON_MAP[category.icon] || Layers;

  return (
    <Link
      to={`/explore?category=${encodeURIComponent(category.id)}`}
      className="group flex flex-col justify-between p-5 rounded-2xl border border-token surface-elevated hover:border-[#f97316] hover:-translate-y-0.5 transition-all duration-200 shadow-2xs hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="w-11 h-11 rounded-xl surface-secondary border border-token flex items-center justify-center text-ink group-hover:bg-[#f97316] group-hover:text-white group-hover:border-[#f97316] transition-colors">
          <Icon size={20} />
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-ink group-hover:text-[#f97316] transition-colors">
          {category.count} tools
          <ArrowUpRight size={14} />
        </span>
      </div>

      <div className="mt-4">
        <h3 className="font-display font-bold text-base text-ink group-hover:text-[#f97316] transition-colors">
          {category.name}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted-ink line-clamp-2">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
