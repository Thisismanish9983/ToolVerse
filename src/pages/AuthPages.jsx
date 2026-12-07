import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  GitCompareArrows,
  LogOut,
  MessageSquare,
  Monitor,
  Moon,
  Settings,
  Sun,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SoftwareCard from '../components/SoftwareCard';
import ReviewCard from '../components/ReviewCard';
import SoftwareLogo from '../components/SoftwareLogo';

export function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    login({ email });
    navigate('/profile');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="p-7 sm:p-8 rounded-3xl border border-token surface-elevated shadow-sm space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
            Demo Authentication
          </span>
          <h1 className="font-display text-2xl font-extrabold text-ink">Welcome back to ToolVerse</h1>
          <p className="text-xs text-muted-ink">
            Sign in to access your saved wishlist, reviews, and comparison history.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="tv-field">
            <label htmlFor="login-email" className="block text-xs font-semibold text-ink mb-1.5">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Enter a valid email address.</div>
          </div>

          <div className="tv-field">
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="login-password" className="block text-xs font-semibold text-ink">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs font-semibold text-[#f97316] hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              id="login-password"
              type="password"
              required
              minLength={6}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Password must be at least 6 characters.</div>
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Login (Demo Session)
          </button>
        </form>

        <p className="text-center text-xs text-muted-ink">
          New to ToolVerse?{' '}
          <Link to="/signup" className="font-semibold text-[#f97316] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export function SignupPage() {
  const { signup } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    signup({ name, email });
    navigate('/profile');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="p-7 sm:p-8 rounded-3xl border border-token surface-elevated shadow-sm space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
            Create Demo Account
          </span>
          <h1 className="font-display text-2xl font-extrabold text-ink">Join ToolVerse</h1>
          <p className="text-xs text-muted-ink">
            Save software wishlists, track product comparisons, and submit community reviews.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="tv-field">
            <label htmlFor="signup-name" className="block text-xs font-semibold text-ink mb-1.5">
              Full Name
            </label>
            <input
              id="signup-name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Mercer"
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Enter your full name (at least 2 characters).</div>
          </div>

          <div className="tv-field">
            <label htmlFor="signup-email" className="block text-xs font-semibold text-ink mb-1.5">
              Work or Personal Email
            </label>
            <input
              id="signup-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Enter a valid email address.</div>
          </div>

          <div className="tv-field">
            <label htmlFor="signup-password" className="block text-xs font-semibold text-ink mb-1.5">
              Password (8+ characters)
            </label>
            <input
              id="signup-password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Password must be at least 8 characters long.</div>
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-xs text-muted-ink">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#f97316] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const { addToast } = useApp();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setSent(true);
    addToast(`Demo reset link prepared for ${email}`, 'success');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="p-7 sm:p-8 rounded-3xl border border-token surface-elevated shadow-sm space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
            Account Recovery
          </span>
          <h1 className="font-display text-2xl font-extrabold text-ink">Reset your password</h1>
          <p className="text-xs text-muted-ink">
            Enter your account email and we will simulate sending recovery instructions.
          </p>
        </div>

        {sent ? (
          <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 size={16} />
              Demo Reset Instructions Sent
            </div>
            <p className="text-xs text-muted-ink">
              If an account exists for <strong>{email}</strong>, a recovery link would be dispatched in production.
            </p>
            <Link
              to="/login"
              className="inline-block pt-1 text-xs font-semibold text-[#f97316] hover:underline"
            >
              Return to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="tv-field">
              <label htmlFor="reset-email" className="block text-xs font-semibold text-ink mb-1.5">
                Account Email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
              />
              <div className="tv-field-error">Please enter a valid email address.</div>
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm cursor-pointer"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function ProfilePage() {
  const {
    currentUser,
    login,
    logout,
    updateProfile,
    wishlist,
    softwareList,
    reviews,
    compareHistory,
    themeMode,
    systemScheme,
    setThemeMode,
  } = useApp();

  const [activeTab, setActiveTab] = useState('saved');
  const [editName, setEditName] = useState(currentUser?.name || 'Alex Mercer');
  const [editBio, setEditBio] = useState(
    currentUser?.bio || 'Product builder exploring AI, design, and developer workflows.'
  );

  const savedSoftware = wishlist
    .map((slug) => softwareList.find((s) => s.slug === slug))
    .filter(Boolean);

  const myReviews = reviews.filter((r) => !r.isDemo);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    if (!currentUser) {
      login({ email: 'alex.mercer@toolverse.demo', name: editName });
    } else {
      updateProfile({ name: editName, bio: editBio });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Profile Banner */}
      <div className="p-6 sm:p-8 rounded-3xl border border-token surface-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#171717] dark:bg-white text-white dark:text-[#171717] flex items-center justify-center font-display font-extrabold text-2xl">
            {(currentUser?.name || 'G').slice(0, 1).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-2xl font-extrabold text-ink">
                {currentUser ? currentUser.name : 'Guest Workspace'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#f97316]/12 text-[#f97316] text-xs font-semibold">
                {currentUser ? 'Demo Member' : 'Local Guest'}
              </span>
            </div>
            <p className="text-xs text-muted-ink mt-1">
              {currentUser
                ? currentUser.email
                : 'Your wishlist and comparison history are saved automatically in localStorage.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {currentUser ? (
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-token surface-secondary hover:border-[#f97316] text-xs font-semibold text-ink cursor-pointer"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#f97316] text-white text-xs font-semibold"
            >
              <User size={14} />
              Sign In (Demo)
            </Link>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-token pb-3">
        {[
          { id: 'saved', label: `Saved Software (${savedSoftware.length})`, icon: Bookmark },
          { id: 'reviews', label: `My Reviews (${myReviews.length})`, icon: MessageSquare },
          { id: 'history', label: `Comparison History (${compareHistory.length})`, icon: GitCompareArrows },
          { id: 'settings', label: 'Account Settings', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#171717] text-white dark:bg-white dark:text-[#171717]'
                  : 'surface-secondary text-ink hover:text-[#f97316]'
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'saved' && (
        <div>
          {savedSoftware.length === 0 ? (
            <div className="p-12 rounded-3xl border border-dashed border-token surface-secondary text-center space-y-3">
              <p className="font-semibold text-ink">Your wishlist is empty</p>
              <p className="text-xs text-muted-ink">
                Bookmark tools anywhere in the marketplace to compare or revisit them later.
              </p>
              <Link
                to="/explore"
                className="inline-block px-5 py-2.5 rounded-xl bg-[#f97316] text-white text-xs font-semibold"
              >
                Explore Software
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedSoftware.map((tool) => (
                <SoftwareCard key={tool.slug} software={tool} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div>
          {myReviews.length === 0 ? (
            <div className="p-12 rounded-3xl border border-dashed border-token surface-secondary text-center space-y-3">
              <p className="font-semibold text-ink">You haven’t submitted any reviews yet</p>
              <p className="text-xs text-muted-ink">
                Share your hands-on takeaways on any product page or in the Reviews hub.
              </p>
              <Link
                to="/reviews"
                className="inline-block px-5 py-2.5 rounded-xl bg-[#f97316] text-white text-xs font-semibold"
              >
                Write a Review
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {myReviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {compareHistory.map((entry) => {
            const items = entry.slugs
              .map((s) => softwareList.find((item) => item.slug === s))
              .filter(Boolean);
            if (items.length < 2) return null;
            return (
              <div
                key={entry.id}
                className="p-4 rounded-2xl border border-token surface-elevated flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex flex-wrap items-center gap-3">
                  {items.map((item, idx) => (
                    <React.Fragment key={item.slug}>
                      {idx > 0 && <span className="text-xs font-bold text-muted-ink">vs</span>}
                      <div className="inline-flex items-center gap-2">
                        <SoftwareLogo software={item} size="xs" />
                        <span className="text-sm font-semibold text-ink">{item.name}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-muted-ink">{entry.timestamp}</span>
                  <Link
                    to={`/compare?tools=${entry.slugs.join(',')}`}
                    className="px-3.5 py-2 rounded-xl bg-[#f97316] text-white text-xs font-semibold"
                  >
                    Reopen Matrix
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form
            onSubmit={handleSaveSettings}
            className="p-6 rounded-2xl border border-token surface-elevated space-y-4"
          >
            <h2 className="font-display font-bold text-lg text-ink">Profile Details</h2>
            <div>
              <label htmlFor="prof-name" className="block text-xs font-semibold text-ink mb-1">
                Display Name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
              />
            </div>
            <div>
              <label htmlFor="prof-bio" className="block text-xs font-semibold text-ink mb-1">
                Bio / Role
              </label>
              <textarea
                id="prof-bio"
                rows={3}
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold cursor-pointer"
            >
              Save Profile Settings
            </button>
          </form>

          {/* 3-State Appearance Setting (per dark-mode-toggle guide) */}
          <div className="p-6 rounded-2xl border border-token surface-elevated space-y-4">
            <h2 className="font-display font-bold text-lg text-ink">Appearance Preference</h2>
            <p className="text-xs text-muted-ink">
              Choose whether ToolVerse follows your operating system theme or pins light/dark mode.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  id: 'system',
                  label: `System (${systemScheme})`,
                  icon: Monitor,
                },
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = themeMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setThemeMode(opt.id)}
                    className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f97316] bg-[#f97316]/12 text-[#f97316]'
                        : 'border-token surface-secondary text-ink hover:border-[#f97316]'
                    }`}
                  >
                    <Icon size={15} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
