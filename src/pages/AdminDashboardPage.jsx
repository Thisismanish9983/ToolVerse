import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Check,
  FolderPlus,
  Inbox,
  Layers,
  MessageSquare,
  Package,
  Shield,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADMIN_STATS_SERIES } from '../data/adminData';
import SoftwareLogo from '../components/SoftwareLogo';
import RatingStars from '../components/RatingStars';

const NAV_TABS = [
  { id: 'overview', label: 'Overview & Analytics', icon: BarChart3 },
  { id: 'submissions', label: 'Pending Submissions', icon: Inbox },
  { id: 'software', label: 'Manage Software', icon: Package },
  { id: 'featured', label: 'Featured Listings', icon: Sparkles },
  { id: 'categories', label: 'Manage Categories', icon: Layers },
  { id: 'reviews', label: 'Manage Reviews', icon: MessageSquare },
  { id: 'users', label: 'Manage Users', icon: Users },
];

export default function AdminDashboardPage() {
  const {
    softwareList,
    categories,
    reviews,
    submissions,
    users,
    approveSubmission,
    rejectSubmission,
    toggleFeaturedSoftware,
    deleteSoftware,
    addCategory,
    deleteReview,
    toggleUserStatus,
  } = useApp();

  const [activeTab, setActiveTab] = useState('overview');
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  const pendingCount = submissions.filter((s) => s.status === 'Pending').length;
  const maxVisits = Math.max(...ADMIN_STATS_SERIES.map((d) => d.visits));
  const maxReviews = Math.max(...ADMIN_STATS_SERIES.map((d) => d.reviews));

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    addCategory(newCatName, newCatDesc);
    setNewCatName('');
    setNewCatDesc('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-token">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#171717] dark:bg-white text-white dark:text-[#171717] flex items-center justify-center">
            <Shield size={18} className="text-[#f97316]" />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Admin Control Center
            </h1>
            <p className="text-xs text-muted-ink">
              Demo management dashboard — changes update your local marketplace state live.
            </p>
          </div>
        </div>
        <Link
          to="/explore"
          className="px-4 py-2 rounded-xl border border-token surface-elevated hover:border-[#f97316] text-xs font-semibold text-ink self-start sm:self-auto"
        >
          View Live Marketplace
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 p-3 rounded-2xl border border-token surface-elevated space-y-1">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#f97316] text-white'
                    : 'text-ink hover:bg-[#f7f7f5] dark:hover:bg-[#242424]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon size={15} />
                  {tab.label}
                </span>
                {tab.id === 'submissions' && pendingCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      active ? 'bg-white text-[#f97316]' : 'bg-[#f97316] text-white'
                    }`}
                  >
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Main Workspace */}
        <div className="lg:col-span-9 space-y-6">
          {/* KPI Row */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl border border-token surface-elevated">
              <div className="text-xs font-semibold text-muted-ink">Total Listed Software</div>
              <div className="mt-2 font-display text-3xl font-extrabold text-ink tabular-nums">
                {softwareList.length}
              </div>
              <div className="mt-1 text-[11px] text-[#f97316] font-semibold">
                Across {categories.length} categories
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-token surface-elevated">
              <div className="text-xs font-semibold text-muted-ink">Total Users (Demo)</div>
              <div className="mt-2 font-display text-3xl font-extrabold text-ink tabular-nums">
                {users.length}
              </div>
              <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                {users.filter((u) => u.status === 'Active').length} active accounts
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-token surface-elevated">
              <div className="text-xs font-semibold text-muted-ink">Total Reviews</div>
              <div className="mt-2 font-display text-3xl font-extrabold text-ink tabular-nums">
                {reviews.length}
              </div>
              <div className="mt-1 text-[11px] text-muted-ink">
                Seed demo + local entries
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-token surface-elevated">
              <div className="text-xs font-semibold text-muted-ink">Pending Submissions</div>
              <div className="mt-2 font-display text-3xl font-extrabold text-[#f97316] tabular-nums">
                {pendingCount}
              </div>
              <div className="mt-1 text-[11px] text-muted-ink">
                Awaiting editorial approval
              </div>
            </div>
          </div>

          {/* Tab Views */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bar Chart 1: Monthly Marketplace Discovery Visits */}
              <div className="p-6 rounded-2xl border border-token surface-elevated space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display font-bold text-base text-ink">
                      Monthly Discovery Traffic (k)
                    </h2>
                    <p className="text-xs text-muted-ink">Mock analytics series</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#f97316]/12 text-[#f97316] text-xs font-bold">
                    +16% MoM
                  </span>
                </div>

                <div className="h-44 flex items-end gap-3 pt-4">
                  {ADMIN_STATS_SERIES.map((d) => (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[11px] font-bold text-ink tabular-nums">{d.visits}k</span>
                      <div
                        className="w-full rounded-t-xl bg-[#f97316] transition-all"
                        style={{ height: `${Math.round((d.visits / maxVisits) * 100)}%` }}
                      />
                      <span className="text-xs text-muted-ink font-medium">{d.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bar Chart 2: Reviews & Submissions Velocity */}
              <div className="p-6 rounded-2xl border border-token surface-elevated space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display font-bold text-base text-ink">
                      Review & Submission Velocity
                    </h2>
                    <p className="text-xs text-muted-ink">Mock engagement chart</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full surface-secondary border border-token text-xs font-bold text-ink">
                    Demo Metrics
                  </span>
                </div>

                <div className="h-44 flex items-end gap-3 pt-4">
                  {ADMIN_STATS_SERIES.map((d) => (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[11px] font-bold text-ink tabular-nums">{d.reviews}</span>
                      <div className="w-full flex items-end gap-1 h-full">
                        <div
                          className="flex-1 rounded-t-lg bg-[#171717] dark:bg-white"
                          style={{ height: `${Math.round((d.reviews / maxReviews) * 100)}%` }}
                          title={`Reviews: ${d.reviews}`}
                        />
                        <div
                          className="flex-1 rounded-t-lg bg-[#f97316]"
                          style={{ height: `${Math.max(12, Math.round((d.submissions / 40) * 100))}%` }}
                          title={`Submissions: ${d.submissions}`}
                        />
                      </div>
                      <span className="text-xs text-muted-ink font-medium">{d.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'submissions' && (
            <div className="rounded-2xl border border-token surface-elevated overflow-hidden">
              <div className="p-5 border-b border-token flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-ink">
                  Software Submission Queue
                </h2>
                <span className="text-xs text-muted-ink">{submissions.length} total entries</span>
              </div>
              <div className="divide-y divide-[var(--border-color)]">
                {submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-base text-ink">{sub.name}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold surface-secondary border border-token text-muted-ink">
                          {sub.category}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            sub.status === 'Approved'
                              ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                              : sub.status === 'Rejected'
                              ? 'bg-red-500/12 text-red-600'
                              : 'bg-[#f97316]/12 text-[#f97316]'
                          }`}
                        >
                          {sub.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-ink">{sub.shortDescription}</p>
                      <p className="text-[11px] text-muted-ink">
                        URL: {sub.officialUrl} • Submitted {sub.submittedAt}
                      </p>
                    </div>

                    {sub.status === 'Pending' && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => approveSubmission(sub.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold cursor-pointer"
                        >
                          <Check size={14} />
                          Approve & Publish
                        </button>
                        <button
                          type="button"
                          onClick={() => rejectSubmission(sub.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-token surface-secondary text-xs font-semibold text-ink hover:border-red-500 cursor-pointer"
                        >
                          <X size={14} />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'software' || activeTab === 'featured') && (
            <div className="rounded-2xl border border-token surface-elevated overflow-x-auto">
              <div className="p-5 border-b border-token flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-ink">
                  {activeTab === 'featured' ? 'Featured Listings Control' : 'Software Catalog Management'}
                </h2>
                <span className="text-xs text-muted-ink">{softwareList.length} listed</span>
              </div>
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead className="surface-secondary border-b border-token text-muted-ink uppercase">
                  <tr>
                    <th className="p-4">Software</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Pricing</th>
                    <th className="p-4">Demo Rating</th>
                    <th className="p-4">Featured</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {softwareList.map((item) => (
                    <tr key={item.slug} className="hover:bg-[#f7f7f5]/60 dark:hover:bg-[#242424]/60">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <SoftwareLogo software={item} size="xs" />
                          <div>
                            <Link
                              to={`/software/${item.slug}`}
                              className="font-bold text-ink hover:text-[#f97316]"
                            >
                              {item.name}
                            </Link>
                            <div className="text-[11px] text-muted-ink">{item.vendor}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-muted-ink">{item.category}</td>
                      <td className="p-4 font-semibold text-ink">{item.pricingModel}</td>
                      <td className="p-4">
                        <RatingStars rating={item.demoRating} size={13} />
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => toggleFeaturedSoftware(item.slug)}
                          className={`px-3 py-1 rounded-full font-semibold cursor-pointer ${
                            item.featured
                              ? 'bg-[#f97316] text-white'
                              : 'surface-secondary border border-token text-muted-ink'
                          }`}
                        >
                          {item.featured ? 'Featured' : 'Standard'}
                        </button>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => deleteSoftware(item.slug)}
                          className="p-1.5 rounded-lg border border-token text-muted-ink hover:text-red-600 hover:border-red-500 cursor-pointer"
                          aria-label={`Delete ${item.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddCategory}
                className="p-5 rounded-2xl border border-token surface-elevated flex flex-col sm:flex-row gap-3 items-end"
              >
                <div className="flex-1 w-full">
                  <label htmlFor="cat-name" className="block text-xs font-semibold text-ink mb-1">
                    New Category Name
                  </label>
                  <input
                    id="cat-name"
                    type="text"
                    required
                    minLength={2}
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="e.g. Developer Infrastructure"
                    className="w-full h-10 px-3 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
                  />
                </div>
                <div className="flex-1 w-full">
                  <label htmlFor="cat-desc" className="block text-xs font-semibold text-ink mb-1">
                    Description
                  </label>
                  <input
                    id="cat-desc"
                    type="text"
                    required
                    minLength={6}
                    value={newCatDesc}
                    onChange={(e) => setNewCatDesc(e.target.value)}
                    placeholder="Short category summary..."
                    className="w-full h-10 px-3 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 px-5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <FolderPlus size={15} />
                  Add Category
                </button>
              </form>

              <div className="rounded-2xl border border-token surface-elevated overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="surface-secondary border-b border-token text-muted-ink uppercase">
                    <tr>
                      <th className="p-4">Category</th>
                      <th className="p-4">Description</th>
                      <th className="p-4 text-right">Listed Tools</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {categories.map((cat) => (
                      <tr key={cat.id}>
                        <td className="p-4 font-bold text-ink">{cat.name}</td>
                        <td className="p-4 text-muted-ink">{cat.description}</td>
                        <td className="p-4 text-right font-bold text-[#f97316] tabular-nums">
                          {cat.count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="rounded-2xl border border-token surface-elevated overflow-x-auto">
              <div className="p-5 border-b border-token">
                <h2 className="font-display font-bold text-lg text-ink">Manage Reviews</h2>
              </div>
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead className="surface-secondary border-b border-token text-muted-ink uppercase">
                  <tr>
                    <th className="p-4">Software</th>
                    <th className="p-4">Headline</th>
                    <th className="p-4">Reviewer</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4 text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {reviews.map((rev) => (
                    <tr key={rev.id}>
                      <td className="p-4 font-bold text-ink">{rev.softwareName}</td>
                      <td className="p-4 text-ink max-w-xs truncate">{rev.title}</td>
                      <td className="p-4 text-muted-ink">{rev.reviewerName}</td>
                      <td className="p-4">
                        <RatingStars rating={rev.rating} size={13} />
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => deleteReview(rev.id)}
                          className="p-1.5 rounded-lg border border-token text-muted-ink hover:text-red-600 cursor-pointer"
                          aria-label={`Delete review ${rev.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="rounded-2xl border border-token surface-elevated overflow-x-auto">
              <div className="p-5 border-b border-token">
                <h2 className="font-display font-bold text-lg text-ink">Manage Users (Demo)</h2>
              </div>
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead className="surface-secondary border-b border-token text-muted-ink uppercase">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Toggle Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="p-4 font-bold text-ink">{u.name}</td>
                      <td className="p-4 text-muted-ink">{u.email}</td>
                      <td className="p-4 text-ink">{u.role}</td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-semibold ${
                            u.status === 'Active'
                              ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                              : 'bg-[#f97316]/12 text-[#f97316]'
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => toggleUserStatus(u.id)}
                          className="px-3 py-1.5 rounded-lg border border-token surface-secondary hover:border-[#f97316] font-semibold text-ink cursor-pointer"
                        >
                          {u.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
