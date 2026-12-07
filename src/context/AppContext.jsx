import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { SOFTWARE_LIST } from '../data/softwareData';
import { CATEGORIES } from '../data/categories';
import { INITIAL_DEMO_REVIEWS } from '../data/reviewsData';
import { INITIAL_DEMO_USERS, INITIAL_PENDING_SUBMISSIONS } from '../data/adminData';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  COLOR_SCHEME: 'toolverse_color_scheme',
  WISHLIST: 'toolverse_wishlist',
  COMPARE: 'toolverse_compare',
  COMPARE_HISTORY: 'toolverse_compare_history',
  RECENTLY_VIEWED: 'toolverse_recently_viewed',
  REVIEWS: 'toolverse_reviews',
  HELPFUL: 'toolverse_helpful_votes',
  SUBMISSIONS: 'toolverse_submissions',
  USER: 'toolverse_auth_user',
  SOFTWARE: 'toolverse_software_catalog',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredSchemeOverride() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.COLOR_SCHEME);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const [systemScheme, setSystemScheme] = useState(getSystemScheme);
  const [schemeOverride, setSchemeOverride] = useState(readStoredSchemeOverride);

  const resolvedTheme = schemeOverride || systemScheme;

  // Apply color-scheme to <meta> and <html> per modern dark-mode-toggle pattern
  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', schemeOverride ?? 'light dark');
    }
    document.documentElement.dataset.theme = resolvedTheme;
  }, [schemeOverride, resolvedTheme]);

  // Listen to OS color scheme changes & cross-tab storage changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (e) => {
      setSystemScheme(e.matches ? 'dark' : 'light');
    };
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEYS.COLOR_SCHEME) {
        setSchemeOverride(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };
    mq.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      mq.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const target = resolvedTheme === 'dark' ? 'light' : 'dark';
    try {
      if (target === systemScheme) {
        localStorage.removeItem(STORAGE_KEYS.COLOR_SCHEME);
        setSchemeOverride(null);
      } else {
        localStorage.setItem(STORAGE_KEYS.COLOR_SCHEME, target);
        setSchemeOverride(target);
      }
    } catch {
      setSchemeOverride(target === systemScheme ? null : target);
    }
  }, [resolvedTheme, systemScheme]);

  const setThemeMode = useCallback(
    (mode) => {
      try {
        if (mode === 'system') {
          localStorage.removeItem(STORAGE_KEYS.COLOR_SCHEME);
          setSchemeOverride(null);
        } else if (mode === 'light' || mode === 'dark') {
          localStorage.setItem(STORAGE_KEYS.COLOR_SCHEME, mode);
          setSchemeOverride(mode);
        }
      } catch {
        setSchemeOverride(mode === 'system' ? null : mode);
      }
    },
    []
  );

  // Toast notifications
  const [toasts, setToasts] = useState([]);
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Core catalog & categories
  const [softwareList, setSoftwareList] = useState(() =>
    readStorage(STORAGE_KEYS.SOFTWARE, SOFTWARE_LIST)
  );
  const [categories, setCategories] = useState(CATEGORIES);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.SOFTWARE, softwareList);
  }, [softwareList]);

  // Wishlist (persisted)
  const [wishlist, setWishlist] = useState(() =>
    readStorage(STORAGE_KEYS.WISHLIST, ['claude', 'figma', 'cursor'])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  const toggleWishlist = useCallback(
    (slug, name) => {
      setWishlist((prev) => {
        const exists = prev.includes(slug);
        const next = exists ? prev.filter((item) => item !== slug) : [...prev, slug];
        addToast(
          exists
            ? `${name || 'Software'} removed from Wishlist`
            : `${name || 'Software'} saved to Wishlist`,
          exists ? 'info' : 'success'
        );
        return next;
      });
    },
    [addToast]
  );

  // Compare list (2-3 software slugs, persisted)
  const [compareList, setCompareList] = useState(() =>
    readStorage(STORAGE_KEYS.COMPARE, ['chatgpt', 'claude'])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.COMPARE, compareList);
  }, [compareList]);

  const toggleCompare = useCallback(
    (slug, name) => {
      setCompareList((prev) => {
        if (prev.includes(slug)) {
          addToast(`${name || 'Software'} removed from comparison`, 'info');
          return prev.filter((item) => item !== slug);
        }
        if (prev.length >= 3) {
          addToast('You can compare up to 3 software products at a time', 'warning');
          return prev;
        }
        addToast(`${name || 'Software'} added to comparison`, 'success');
        return [...prev, slug];
      });
    },
    [addToast]
  );

  const setCompareSlugs = useCallback((slugs) => {
    setCompareList(slugs.slice(0, 3));
  }, []);

  // Comparison history
  const [compareHistory, setCompareHistory] = useState(() =>
    readStorage(STORAGE_KEYS.COMPARE_HISTORY, [
      { id: 'hist-1', slugs: ['chatgpt', 'claude'], timestamp: '2026-11-16' },
      { id: 'hist-2', slugs: ['figma', 'adobe-xd'], timestamp: '2026-11-12' },
    ])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.COMPARE_HISTORY, compareHistory);
  }, [compareHistory]);

  const recordCompareHistory = useCallback((slugs) => {
    if (!slugs || slugs.length < 2) return;
    const key = [...slugs].sort().join('|');
    setCompareHistory((prev) => {
      const filtered = prev.filter((entry) => [...entry.slugs].sort().join('|') !== key);
      return [
        {
          id: `hist-${Date.now()}`,
          slugs,
          timestamp: new Date().toISOString().slice(0, 10),
        },
        ...filtered,
      ].slice(0, 8);
    });
  }, []);

  // Recently viewed software
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    readStorage(STORAGE_KEYS.RECENTLY_VIEWED, [])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.RECENTLY_VIEWED, recentlyViewed);
  }, [recentlyViewed]);

  const markSoftwareViewed = useCallback((slug) => {
    setRecentlyViewed((prev) => [slug, ...prev.filter((s) => s !== slug)].slice(0, 6));
  }, []);

  // Reviews & helpful votes
  const [reviews, setReviews] = useState(() =>
    readStorage(STORAGE_KEYS.REVIEWS, INITIAL_DEMO_REVIEWS)
  );
  const [helpfulVotes, setHelpfulVotes] = useState(() =>
    readStorage(STORAGE_KEYS.HELPFUL, [])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.REVIEWS, reviews);
  }, [reviews]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.HELPFUL, helpfulVotes);
  }, [helpfulVotes]);

  const toggleHelpful = useCallback((reviewId) => {
    setHelpfulVotes((prev) => {
      const already = prev.includes(reviewId);
      setReviews((curr) =>
        curr.map((r) =>
          r.id === reviewId
            ? { ...r, helpfulCount: Math.max(0, r.helpfulCount + (already ? -1 : 1)) }
            : r
        )
      );
      return already ? prev.filter((id) => id !== reviewId) : [...prev, reviewId];
    });
  }, []);

  const addReview = useCallback(
    ({ softwareSlug, rating, title, description, reviewerName }) => {
      const target = softwareList.find((s) => s.slug === softwareSlug);
      if (!target) return null;

      const newReview = {
        id: `rev-${Date.now()}`,
        softwareId: target.id,
        softwareName: target.name,
        softwareSlug: target.slug,
        rating: Number(rating),
        title: title.trim(),
        description: description.trim(),
        reviewerName: reviewerName?.trim() || 'Community Member',
        reviewerRole: 'Local Session Submission',
        date: new Date().toISOString().slice(0, 10),
        helpfulCount: 0,
        isDemo: false,
      };

      setReviews((prev) => [newReview, ...prev]);
      addToast(`Review submitted for ${target.name}`, 'success');
      return newReview;
    },
    [softwareList, addToast]
  );

  const deleteReview = useCallback(
    (reviewId) => {
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      addToast('Review removed', 'info');
    },
    [addToast]
  );

  // Submissions & Admin management
  const [submissions, setSubmissions] = useState(() =>
    readStorage(STORAGE_KEYS.SUBMISSIONS, INITIAL_PENDING_SUBMISSIONS)
  );
  const [users, setUsers] = useState(INITIAL_DEMO_USERS);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.SUBMISSIONS, submissions);
  }, [submissions]);

  const submitSoftware = useCallback(
    (payload) => {
      const newSub = {
        id: `sub-${Date.now()}`,
        ...payload,
        submittedAt: new Date().toISOString().slice(0, 10),
        status: 'Pending',
      };
      setSubmissions((prev) => [newSub, ...prev]);
      addToast(`"${payload.name}" submitted for editorial review`, 'success');
      return newSub;
    },
    [addToast]
  );

  const approveSubmission = useCallback(
    (subId) => {
      const sub = submissions.find((s) => s.id === subId);
      if (!sub) return;
      const slug = sub.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const catObj = categories.find((c) => c.name === sub.category || c.id === sub.categoryId);

      const newSoftware = {
        id: slug,
        slug: softwareList.some((s) => s.slug === slug) ? `${slug}-${Date.now().toString().slice(-3)}` : slug,
        name: sub.name,
        vendor: sub.vendor || 'Independent Publisher',
        category: catObj?.name || sub.category,
        categoryId: catObj?.id || sub.categoryId || 'productivity',
        tagline: sub.shortDescription,
        shortDescription: sub.shortDescription,
        detailedDescription: sub.detailedDescription || sub.shortDescription,
        officialUrl: sub.officialUrl,
        pricingModel: sub.pricingModel || 'Freemium',
        freePlanAvailable: sub.pricingModel === 'Free' || sub.pricingModel === 'Freemium' || sub.pricingModel === 'Open Source',
        pricingPlans: [
          { name: sub.pricingModel || 'Standard', price: 'See official site', note: 'User-submitted listing' },
        ],
        platforms: sub.platforms?.length ? sub.platforms : ['Web'],
        keyFeatures: sub.keyFeatures?.length ? sub.keyFeatures : ['Core workflow tools'],
        pros: ['Newly submitted software listing'],
        cons: ['Community reviews still collecting'],
        bestUseCase: `Teams looking for ${sub.category || 'modern'} tooling.`,
        demoRating: 4.5,
        demoReviewCount: 1,
        demoEaseOfUse: 4.5,
        featured: false,
        trending: false,
        topRated: false,
        recentlyAdded: true,
        releaseOrder: 100 + softwareList.length,
        logoKey: 'custom',
        logoDataUrl: sub.logoDataUrl || null,
        screenshots: sub.screenshots || [],
      };

      setSoftwareList((prev) => [newSoftware, ...prev]);
      setSubmissions((prev) =>
        prev.map((item) => (item.id === subId ? { ...item, status: 'Approved' } : item))
      );
      addToast(`${sub.name} approved and published to Marketplace`, 'success');
    },
    [submissions, categories, softwareList, addToast]
  );

  const rejectSubmission = useCallback(
    (subId) => {
      setSubmissions((prev) =>
        prev.map((item) => (item.id === subId ? { ...item, status: 'Rejected' } : item))
      );
      addToast('Submission marked as rejected', 'info');
    },
    [addToast]
  );

  const toggleFeaturedSoftware = useCallback(
    (slug) => {
      setSoftwareList((prev) =>
        prev.map((s) => (s.slug === slug ? { ...s, featured: !s.featured } : s))
      );
      addToast('Featured listing status updated', 'success');
    },
    [addToast]
  );

  const deleteSoftware = useCallback(
    (slug) => {
      setSoftwareList((prev) => prev.filter((s) => s.slug !== slug));
      addToast('Software removed from catalog', 'info');
    },
    [addToast]
  );

  const addCategory = useCallback(
    (name, description) => {
      const id = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      if (categories.some((c) => c.id === id)) {
        addToast('Category already exists', 'warning');
        return;
      }
      setCategories((prev) => [
        ...prev,
        { id, name: name.trim(), description: description.trim(), icon: 'Layers', featured: false },
      ]);
      addToast(`Category "${name}" added`, 'success');
    },
    [categories, addToast]
  );

  const toggleUserStatus = useCallback(
    (userId) => {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' }
            : u
        )
      );
      addToast('User status updated', 'info');
    },
    [addToast]
  );

  // Mock Auth
  const [currentUser, setCurrentUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USER, currentUser);
  }, [currentUser]);

  const login = useCallback(
    ({ email, name }) => {
      const userObj = {
        id: 'demo-user-1',
        name: name || email.split('@')[0] || 'Alex Mercer',
        email,
        role: 'Member',
        bio: 'Product builder exploring AI, design, and developer workflows.',
        joined: '2026-11-01',
      };
      setCurrentUser(userObj);
      addToast(`Welcome back, ${userObj.name}`, 'success');
      return userObj;
    },
    [addToast]
  );

  const signup = useCallback(
    ({ name, email }) => {
      const userObj = {
        id: `demo-user-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        role: 'Member',
        bio: 'New ToolVerse member.',
        joined: new Date().toISOString().slice(0, 10),
      };
      setCurrentUser(userObj);
      addToast(`Account created for ${userObj.name} (demo session)`, 'success');
      return userObj;
    },
    [addToast]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    addToast('Signed out of demo session', 'info');
  }, [addToast]);

  const updateProfile = useCallback(
    (updates) => {
      setCurrentUser((prev) => (prev ? { ...prev, ...updates } : prev));
      addToast('Profile settings saved', 'success');
    },
    [addToast]
  );

  // Dynamic category counts
  const categoriesWithCounts = useMemo(() => {
    return categories.map((cat) => ({
      ...cat,
      count: softwareList.filter((s) => s.categoryId === cat.id || s.category === cat.name).length,
    }));
  }, [categories, softwareList]);

  const value = {
    // Theme
    themeMode: schemeOverride ?? 'system',
    resolvedTheme,
    systemScheme,
    toggleTheme,
    setThemeMode,
    // Data
    softwareList,
    categories: categoriesWithCounts,
    reviews,
    helpfulVotes,
    submissions,
    users,
    // User collections
    wishlist,
    compareList,
    compareHistory,
    recentlyViewed,
    currentUser,
    toasts,
    // Actions
    addToast,
    removeToast,
    toggleWishlist,
    toggleCompare,
    setCompareSlugs,
    recordCompareHistory,
    markSoftwareViewed,
    toggleHelpful,
    addReview,
    deleteReview,
    submitSoftware,
    approveSubmission,
    rejectSubmission,
    toggleFeaturedSoftware,
    deleteSoftware,
    addCategory,
    toggleUserStatus,
    login,
    signup,
    logout,
    updateProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
