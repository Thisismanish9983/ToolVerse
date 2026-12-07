import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Globe, Mail, Share2 } from 'lucide-react';
import { BrandLogo } from './Navbar';

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-neutral-300 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo inverted />
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              ToolVerse is a software discovery, side-by-side comparison, and community review platform built to help teams choose the right tools faster.
            </p>
            <p className="text-xs text-neutral-500">
              Marketplace demo notice: product descriptions and official URLs reflect public software info; ratings, review counts, and sample tier notes are illustrative demo data.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ToolVerse on GitHub"
                className="w-9 h-9 rounded-xl border border-neutral-800 bg-neutral-900 hover:border-[#f97316] hover:text-[#f97316] flex items-center justify-center transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ToolVerse on X"
                className="w-9 h-9 rounded-xl border border-neutral-800 bg-neutral-900 hover:border-[#f97316] hover:text-[#f97316] flex items-center justify-center transition-colors"
              >
                <Share2 size={16} />
              </a>
              <Link
                to="/contact"
                aria-label="Contact ToolVerse"
                className="w-9 h-9 rounded-xl border border-neutral-800 bg-neutral-900 hover:border-[#f97316] hover:text-[#f97316] flex items-center justify-center transition-colors"
              >
                <Mail size={16} />
              </Link>
              <Link
                to="/explore"
                aria-label="Browse ToolVerse Directory"
                className="w-9 h-9 rounded-xl border border-neutral-800 bg-neutral-900 hover:border-[#f97316] hover:text-[#f97316] flex items-center justify-center transition-colors"
              >
                <Globe size={16} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Marketplace
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/explore" className="hover:text-[#f97316] transition-colors">
                  Explore Software
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#f97316] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-[#f97316] transition-colors">
                  Compare Software
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#f97316] transition-colors">
                  Reviews & Ratings
                </Link>
              </li>
              <li>
                <Link to="/submit" className="hover:text-[#f97316] transition-colors">
                  Submit Software
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/blog" className="hover:text-[#f97316] transition-colors">
                  Editorial Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#f97316] transition-colors">
                  About ToolVerse
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#f97316] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#f97316] transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Legal & Account
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/privacy" className="hover:text-[#f97316] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#f97316] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#f97316] transition-colors">
                  Member Login
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#f97316] transition-colors">
                  My Wishlist & Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} ToolVerse Platform. Built for software discovery & comparison.</p>
          <p>Warm orange, charcoal &amp; white SaaS design • Light &amp; Dark mode</p>
        </div>
      </div>
    </footer>
  );
}
