// Mock administrative dataset for the Admin Dashboard UI demonstration.

export const ADMIN_STATS_SERIES = [
  { month: 'Jun', visits: 42, submissions: 14, reviews: 86 },
  { month: 'Jul', visits: 51, submissions: 18, reviews: 104 },
  { month: 'Aug', visits: 58, submissions: 21, reviews: 118 },
  { month: 'Sep', visits: 69, submissions: 25, reviews: 142 },
  { month: 'Oct', visits: 82, submissions: 31, reviews: 168 },
  { month: 'Nov', visits: 95, submissions: 36, reviews: 194 },
];

export const INITIAL_DEMO_USERS = [
  {
    id: 'usr-1',
    name: 'Elena Vance',
    email: 'elena.vance@toolverse.demo',
    role: 'Editor',
    status: 'Active',
    reviewsCount: 14,
    joined: '2026-03-12',
  },
  {
    id: 'usr-2',
    name: 'Marcus Thorne',
    email: 'marcus.thorne@toolverse.demo',
    role: 'Analyst',
    status: 'Active',
    reviewsCount: 9,
    joined: '2026-04-28',
  },
  {
    id: 'usr-3',
    name: 'Priya Nair',
    email: 'priya.nair@toolverse.demo',
    role: 'Moderator',
    status: 'Active',
    reviewsCount: 22,
    joined: '2026-05-19',
  },
  {
    id: 'usr-4',
    name: 'Daniel Cho',
    email: 'daniel.cho@toolverse.demo',
    role: 'Member',
    status: 'Active',
    reviewsCount: 5,
    joined: '2026-08-04',
  },
  {
    id: 'usr-5',
    name: 'Sofia Lindqvist',
    email: 'sofia.l@toolverse.demo',
    role: 'Member',
    status: 'Pending Verification',
    reviewsCount: 2,
    joined: '2026-10-30',
  },
];

export const INITIAL_PENDING_SUBMISSIONS = [
  {
    id: 'sub-101',
    name: 'Linear',
    officialUrl: 'https://linear.app',
    category: 'Project Management',
    categoryId: 'project-management',
    shortDescription: 'Purpose-built issue tracking and product roadmap system for modern software teams.',
    detailedDescription:
      'Linear streamlines software projects, sprints, tasks, and bug tracking with keyboard-first speed, GitHub/GitLab sync, and automated cycle triage.',
    pricingModel: 'Freemium',
    platforms: ['Web', 'Mac', 'Windows', 'iOS'],
    keyFeatures: ['Keyboard-first command menu', 'Automated sprint cycles', 'Two-way GitHub PR sync', 'Product roadmaps'],
    submittedBy: 'product@linear-demo.example',
    submittedAt: '2026-11-17',
    status: 'Pending',
  },
  {
    id: 'sub-102',
    name: 'Raycast',
    officialUrl: 'https://www.raycast.com',
    category: 'Productivity',
    categoryId: 'productivity',
    shortDescription: 'Blazingly fast extendable launcher for macOS and Windows workflows.',
    detailedDescription:
      'Raycast lets developers and power users control tools, clipboard history, window management, scripts, and AI commands with a couple of keystrokes.',
    pricingModel: 'Freemium',
    platforms: ['Mac', 'Windows'],
    keyFeatures: ['Command palette launcher', 'Clipboard history & snippets', 'Extension store', 'Quicklinks'],
    submittedBy: 'team@raycast-demo.example',
    submittedAt: '2026-11-15',
    status: 'Pending',
  },
];
