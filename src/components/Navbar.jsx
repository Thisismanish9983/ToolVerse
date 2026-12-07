import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  GitCompareArrows,
  Layers,
  Menu,
  Search,
  Shield,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ThemeToggle from './ThemeToggle';
import Modal from './Modal';
import SearchBar from './SearchBar';

export function BrandLogo({ inverted = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group shrink-0">
      <span
        className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-xs transition-colors ${
          inverted
            ? 'bg-white group-hover:bg-[#f97316]'
            : 'bg-[#171717] dark:bg-white group-hover:bg-[#f97316] dark:group-hover:bg-[#f97316]'
        }`}
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 7.5L12 3l8 4.5v9L12 21l-8-4.5v-9Z"
            stroke="currentColor"
            className={
              inverted
                ? 'text-[#171717] group-hover:text-white'
                : 'text-white dark:text-[#171717] group-hover:text-white'
            }
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3" fill="#f97316" className="group-hover:fill-white transition-colors" />
        </svg>
      </span>
      <span
        className={`font-display font-extrabold text-xl tracking-tight ${
          inverted ? 'text-white' : 'text-ink'
        }`}
      >
        Tool<span className="text-[#f97316]">Verse</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { compareList, wishlist, currentUser } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { to: '/explore', label: 'Explore' },
    { to: '/categories', label: 'Categories' },
    { to: '/compare', label: 'Compare', badge: compareList.length },
    { to: '/reviews', label: 'Reviews' },
    { to: '/blog', label: 'Blog' },
    { to: '/submit', label: 'Submit Software' },
  ];

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
      isActive
        ? 'text-[#f97316] bg-[#f97316]/10 font-semibold'
        : 'text-ink hover:text-[#f97316] hover:bg-[#f7f7f5] dark:hover:bg-[#242424]'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-token bg-[var(--bg-primary)]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <BrandLogo />
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-[#f97316] text-white text-[11px] font-bold leading-4 tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-token surface-elevated text-ink hover:border-[#f97316] transition-colors cursor-pointer"
              aria-label="Open software search"
              title="Search software"
            >
              <Search size={16} />
            </button>

            <Link
              to="/profile"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-token surface-elevated text-ink hover:border-[#f97316] transition-colors relative"
              aria-label={`Saved wishlist (${wishlist.length})`}
              title="Wishlist & Profile"
            >
              <Bookmark size={16} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#f97316] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <ThemeToggle />

            <Link
              to="/admin"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-token surface-secondary text-xs font-semibold text-ink hover:border-[#f97316] transition-colors"
              title="Open Admin Dashboard"
            >
              <Shield size={14} className="text-[#f97316]" />
              Admin
            </Link>

            {currentUser ? (
              <Link
                to="/profile"
                className="hidden md:inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-token surface-secondary hover:border-[#f97316] transition-colors"
              >
                <span className="w-6 h-6 rounded-full bg-[#f97316] text-white text-xs font-bold flex items-center justify-center">
                  {currentUser.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="text-xs font-semibold text-ink max-w-[100px] truncate">
                  {currentUser.name}
                </span>
              </Link>
            ) : (
              <div className="hidden md:flex items-center gap-2 ml-1">
                <Link
                  to="/login"
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-ink hover:text-[#f97316] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-xl bg-[#171717] dark:bg-white text-white dark:text-[#171717] hover:bg-[#f97316] hover:text-white dark:hover:bg-[#f97316] dark:hover:text-white text-xs font-semibold transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-token surface-elevated text-ink cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-token surface-elevated px-4 py-4 space-y-2">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass}
                >
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="ml-auto px-2 py-0.5 rounded-full bg-[#f97316] text-white text-xs font-bold">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
              <NavLink
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className={linkClass}
              >
                <Shield size={15} className="text-[#f97316]" />
                Admin Dashboard
              </NavLink>
            </nav>

            <div className="pt-3 border-t border-token flex items-center gap-2">
              {currentUser ? (
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#171717] dark:bg-white text-white dark:text-[#171717] text-xs font-semibold"
                >
                  <User size={14} />
                  {currentUser.name} Profile
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center py-2.5 rounded-xl border border-token text-xs font-semibold text-ink"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center py-2.5 rounded-xl bg-[#f97316] text-white text-xs font-semibold"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <Modal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        title="Search ToolVerse Marketplace"
        maxWidthClass="max-w-2xl"
      >
        <div className="space-y-4">
          <SearchBar
            autoFocus
            size="lg"
            onSubmit={(q) => {
              setSearchModalOpen(false);
              navigate(`/explore?q=${encodeURIComponent(q.trim())}`);
            }}
          />
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-ink">
            <span className="font-semibold text-ink">Quick jumps:</span>
            {[
              { label: 'AI Tools', to: '/explore?category=ai-tools' },
              { label: 'ChatGPT vs Claude', to: '/compare?tools=chatgpt,claude' },
              { label: 'Open Source', to: '/explore?pricing=Open%20Source' },
              { label: 'Web Development', to: '/explore?category=web-development' },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setSearchModalOpen(false);
                  navigate(chip.to);
                }}
                className="px-2.5 py-1 rounded-lg border border-token surface-secondary hover:border-[#f97316] text-ink transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
}
