import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">About ToolVerse</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Clarity for teams choosing modern software
        </h1>
        <p className="text-base text-muted-ink leading-relaxed">
          ToolVerse brings software discovery, side-by-side feature matrices, and community evaluations into one clean workspace—helping builders skip marketing noise and evaluate tools objectively.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="p-6 rounded-2xl border border-token surface-elevated space-y-2">
          <h2 className="font-display font-bold text-lg text-ink">Transparent Product Data</h2>
          <p className="text-sm text-muted-ink leading-relaxed">
            Listings link straight to official vendor websites, clearly distinguish Free, Freemium, Paid, and Open Source models, and label sample demonstration metrics honestly.
          </p>
        </div>
        <div className="p-6 rounded-2xl border border-token surface-elevated space-y-2">
          <h2 className="font-display font-bold text-lg text-ink">Cross-Category Comparisons</h2>
          <p className="text-sm text-muted-ink leading-relaxed">
            Compare any 2 or 3 tools side by side—whether evaluating AI assistants like ChatGPT vs Claude or overlapping project trackers like Trello vs Asana.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/explore" className="px-5 py-3 rounded-xl bg-[#f97316] text-white text-sm font-semibold">
          Explore Directory
        </Link>
        <Link to="/compare" className="px-5 py-3 rounded-xl border border-token surface-secondary text-sm font-semibold text-ink">
          Open Comparison Tool
        </Link>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { addToast } = useApp();
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setSent(true);
    addToast('Inquiry sent (demo confirmation)', 'success');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">Get in Touch</span>
        <h1 className="font-display text-3xl font-extrabold text-ink">Contact ToolVerse</h1>
        <p className="text-sm text-muted-ink">
          Questions about software listings, corrections, or editorial partnerships? Drop us a note below.
        </p>
      </div>

      {sent ? (
        <div className="p-8 rounded-3xl border border-token surface-elevated text-center space-y-3">
          <CheckCircle2 size={28} className="text-emerald-600 mx-auto" />
          <h2 className="font-display font-bold text-xl text-ink">Message Received (Demo)</h2>
          <p className="text-sm text-muted-ink">Thanks, {name}. Our demo team will follow up at {email}.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl border border-token surface-elevated space-y-4">
          <div className="tv-field">
            <label htmlFor="c-name" className="block text-xs font-semibold text-ink mb-1">Your Name</label>
            <input
              id="c-name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Enter your name.</div>
          </div>
          <div className="tv-field">
            <label htmlFor="c-email" className="block text-xs font-semibold text-ink mb-1">Email</label>
            <input
              id="c-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Enter a valid email address.</div>
          </div>
          <div className="tv-field">
            <label htmlFor="c-msg" className="block text-xs font-semibold text-ink mb-1">Message</label>
            <textarea
              id="c-msg"
              required
              minLength={10}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="tv-input w-full p-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Please enter at least 10 characters.</div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold cursor-pointer"
          >
            <Mail size={15} />
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="space-y-3 pb-6 border-b border-token">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f97316]">
          <ShieldCheck size={15} />
          Privacy Policy
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          ToolVerse Privacy Policy
        </h1>
        <p className="text-xs font-medium text-muted-ink">
          Last updated: December 7, 2026 • Client-Side Demonstration Platform
        </p>
      </div>

      <div className="space-y-6 text-sm text-muted-ink leading-relaxed">
        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">1. Overview & Architecture</h2>
          <p>
            ToolVerse is committed to transparent, privacy-respecting software discovery. This web application currently operates as a frontend-only platform: your interactions, saved tools, comparisons, and demo account preferences are processed directly in your browser without transmitting personal data to external analytics or tracking backends.
          </p>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">
            2. Information Stored Locally in Your Browser
          </h2>
          <p>
            To provide a continuous interactive experience across page reloads, ToolVerse stores the following workspace preferences in your browser’s <code>localStorage</code>:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-ink">Theme Preference:</strong> Your chosen light, dark, or system appearance setting.
            </li>
            <li>
              <strong className="text-ink">Wishlist & Comparison Selections:</strong> Software products you bookmark or add to the 2–3 product comparison matrix, plus recent comparison history.
            </li>
            <li>
              <strong className="text-ink">Community Submissions & Reviews:</strong> Any demo reviews, helpfulness votes, or software submission drafts you create during your local session.
            </li>
            <li>
              <strong className="text-ink">Demo Profile State:</strong> Mock authentication details (name, email, bio) entered on the Login, Sign Up, or Profile Settings pages.
            </li>
          </ul>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">
            3. How Uploaded Media & Form Inputs Are Handled
          </h2>
          <p>
            When you attach a logo or product screenshot on the Submit Software page, files are read locally in memory via the browser <code>FileReader</code> API purely for immediate preview and local catalog simulation. Newsletter signups and contact inquiries display client-side validation and confirmation states without sending emails or storing records on remote servers.
          </p>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">
            4. Third-Party Official Websites & External Links
          </h2>
          <p>
            Directory cards, comparison tables, and product detail pages include outbound links to official software vendor websites (such as OpenAI, Anthropic, Figma, Adobe, Blackmagic Design, Microsoft, and others). Once you click an external link and leave ToolVerse, that third-party website’s own privacy policy, cookie practices, and terms govern your visit.
          </p>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">
            5. Your Controls, Clearing Data & Contact
          </h2>
          <p>
            You retain complete control over your local workspace data. You can sign out from your Profile page, remove items from your Wishlist or Comparison matrix at any time, or clear all stored ToolVerse keys by clearing your browser’s site storage for this origin.
          </p>
          <p>
            If you have privacy questions or feedback regarding a listed product, please reach out via our{' '}
            <Link to="/contact" className="font-semibold text-[#f97316] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="space-y-3 pb-6 border-b border-token">
        <div className="text-xs font-bold uppercase tracking-wider text-[#f97316]">Legal & Usage Terms</div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Terms & Conditions
        </h1>
        <p className="text-xs font-medium text-muted-ink">
          Last updated: December 7, 2026 • Governing use of the ToolVerse platform
        </p>
      </div>

      <div className="space-y-6 text-sm text-muted-ink leading-relaxed">
        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">1. Acceptance of Terms</h2>
          <p>
            By accessing or using ToolVerse—including browsing the software directory, comparing tools, reading editorial blog guides, or submitting demo listings and reviews—you agree to be bound by these Terms & Conditions. If you do not agree with any section of these terms, please discontinue use of the platform.
          </p>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">
            2. Marketplace Scope & Illustrative Demo Data
          </h2>
          <p>
            ToolVerse serves as an informational software discovery and comparison showcase. While product names, general descriptions, supported platforms, and official website URLs reflect publicly available product information, the following elements are provided strictly as illustrative sample data:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Sample star ratings, ease-of-use scores, and review counts shown across cards and tables.</li>
            <li>Initial community reviews labeled as &ldquo;Sample Demo Review&rdquo;.</li>
            <li>High-level pricing model tags and illustrative tier summaries.</li>
          </ul>
          <p>
            Software vendors frequently update pricing, free tier quotas, and feature availability. Always verify live subscription fees, licensing terms, and regional availability directly on the official vendor website before purchasing or deploying any software.
          </p>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">
            3. Intellectual Property & Third-Party Trademarks
          </h2>
          <p>
            All third-party product names, brand identities, and service marks referenced on ToolVerse remain the exclusive property of their respective owners. Their inclusion in our directory, comparison matrices, or editorial articles is solely for nominative identification and comparative commentary and does not imply endorsement, partnership, or sponsorship by those vendors.
          </p>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">
            4. User Submissions & Review Guidelines
          </h2>
          <p>
            When submitting a software listing or writing a review on ToolVerse, you agree to provide accurate, lawful, and respectful content. You must not submit misleading URLs, malicious scripts, defamatory claims, spam, or copyrighted material you do not have permission to share. ToolVerse administrators reserve the right to approve, edit, feature, or remove submissions in the moderation queue.
          </p>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">
            5. Disclaimer of Warranties & Limitation of Liability
          </h2>
          <p>
            ToolVerse is provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without warranties of any kind, express or implied, including completeness, fitness for a particular purpose, or uninterrupted availability. ToolVerse is not liable for any direct, indirect, or consequential damages arising from your reliance on comparison summaries, demo metrics, or third-party software linked from this platform.
          </p>
        </section>

        <section className="p-6 rounded-2xl border border-token surface-elevated space-y-3">
          <h2 className="font-display text-lg font-bold text-ink">6. Updates & Contact</h2>
          <p>
            We may revise these Terms & Conditions periodically as new platform features are introduced. Questions, trademark requests, or listing corrections can be submitted through the{' '}
            <Link to="/contact" className="font-semibold text-[#f97316] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
