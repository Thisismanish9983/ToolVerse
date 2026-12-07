import React from 'react';

// Crisp vector software brand marks rendered strictly within our neutral/charcoal/orange/warm palette
// (Zero blue, navy, cyan, or purple colors).
export default function SoftwareLogo({ software, size = 'md', className = '' }) {
  const sizeClasses = {
    xs: 'w-7 h-7 rounded-lg text-xs',
    sm: 'w-9 h-9 rounded-xl text-xs',
    md: 'w-12 h-12 rounded-xl text-sm',
    lg: 'w-16 h-16 rounded-2xl text-lg',
    xl: 'w-20 h-20 rounded-2xl text-xl',
  };

  if (software?.logoDataUrl) {
    return (
      <div
        className={`${sizeClasses[size]} shrink-0 overflow-hidden border border-token surface-secondary flex items-center justify-center ${className}`}
      >
        <img
          src={software.logoDataUrl}
          alt={`${software.name} logo`}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const key = software?.logoKey || software?.slug || '';
  const svgSize = size === 'xs' ? 16 : size === 'sm' ? 20 : size === 'md' ? 24 : size === 'lg' ? 32 : 38;

  const renderMark = () => {
    switch (key) {
      case 'chatgpt':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3a4.5 4.5 0 0 0-3.9 2.25L5.25 10.2a4.5 4.5 0 0 0 1.65 6.15l2.5 1.44" />
            <path d="M21 12a4.5 4.5 0 0 0-2.25-3.9L13.8 5.25a4.5 4.5 0 0 0-6.15 1.65L6.21 9.4" />
            <path d="M12 21a4.5 4.5 0 0 0 3.9-2.25l2.85-4.95a4.5 4.5 0 0 0-1.65-6.15l-2.5-1.44" />
            <circle cx="12" cy="12" r="2.2" fill="#f97316" stroke="none" />
          </svg>
        );
      case 'claude':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2v7m0 6v7M2 12h7m6 0h7M4.93 4.93l4.95 4.95m4.24 4.24l4.95 4.95M19.07 4.93l-4.95 4.95m-4.24 4.24L4.93 19.07"
              stroke="#f97316"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        );
      case 'gemini':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z"
              fill="currentColor"
            />
            <circle cx="18.5" cy="5.5" r="1.5" fill="#f97316" />
          </svg>
        );
      case 'perplexity':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v18" />
            <path d="M5 7l7 5 7-5" />
            <path d="M5 17l7-5 7 5" />
            <rect x="4" y="4" width="16" height="16" rx="2" strokeOpacity="0.35" />
          </svg>
        );
      case 'midjourney':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 17c4-7 6-11 8-13 1 5 3 9 7 13" />
            <path d="M2 19c4-1 16-1 20 0" stroke="#f97316" />
            <path d="M9 17c1.5-3.5 2.5-6 3-8" />
          </svg>
        );
      case 'canva':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M14.8 9.2a3.6 3.6 0 1 0 0 5.6"
              stroke="#f97316"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        );
      case 'figma':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <rect x="6" y="3" width="6" height="6" rx="3" fill="currentColor" />
            <rect x="12" y="3" width="6" height="6" rx="3" fill="#f97316" />
            <rect x="6" y="9" width="6" height="6" rx="3" fill="currentColor" fillOpacity="0.72" />
            <circle cx="15" cy="12" r="3" fill="currentColor" />
            <path d="M6 18a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0Z" fill="#f97316" fillOpacity="0.85" />
          </svg>
        );
      case 'photoshop':
      case 'illustrator':
      case 'premiere':
      case 'adobe-express':
      case 'adobe-xd': {
        const badge =
          key === 'photoshop'
            ? 'Ps'
            : key === 'illustrator'
            ? 'Ai'
            : key === 'premiere'
            ? 'Pr'
            : key === 'adobe-xd'
            ? 'Xd'
            : 'Ax';
        return (
          <div className="w-full h-full flex items-center justify-center bg-[#171717] text-white font-display font-bold tracking-tight text-sm rounded-[inherit] border border-[#2f2f2f]">
            <span>{badge[0]}</span>
            <span className="text-[#f97316]">{badge[1]}</span>
          </div>
        );
      }
      case 'capcut':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7l14 10" />
            <path d="M4 17L18 7" />
            <path d="M18 7h2v10h-2" stroke="#f97316" />
          </svg>
        );
      case 'davinci':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="7.5" r="3.2" fill="#f97316" />
            <circle cx="8" cy="14.5" r="3.2" fill="currentColor" />
            <circle cx="16" cy="14.5" r="3.2" fill="currentColor" fillOpacity="0.55" />
          </svg>
        );
      case 'filmora':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <path d="M7 5l7 7-7 7V5Z" fill="currentColor" />
            <path d="M13 8l5 4-5 4V8Z" fill="#f97316" />
          </svg>
        );
      case 'vscode':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4l4 2v12l-4 2-9-8 9-8Z" />
            <path d="M4 9l5 3-5 3" stroke="#f97316" />
          </svg>
        );
      case 'github':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="currentColor">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.513 2.337 1.088 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.113 2.5.338 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.338 4.688-4.563 4.938.363.312.675.912.675 1.85 0 1.337-.012 2.412-.012 2.75 0 .262.187.575.687.475A10.004 10.004 0 0 0 22 12c0-5.525-4.475-10-10-10Z"
            />
          </svg>
        );
      case 'postman':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" fill="#f97316" />
            <path d="M8 15l7-7m0 0h-4m4 0v4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'webflow':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7l3 10 3.5-7L14 17l5-10" />
            <circle cx="19" cy="7" r="1.5" fill="#f97316" stroke="none" />
          </svg>
        );
      case 'cursor':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2Z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 2v10l8.5-5M12 12l-8.5-5M12 12v10" stroke="#f97316" strokeWidth="1.6" />
          </svg>
        );
      case 'notion':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
            <path d="M8.5 16V8l7 8V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'trello':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.8" />
            <rect x="6.5" y="6.5" width="4.2" height="10" rx="1" fill="currentColor" />
            <rect x="13.3" y="6.5" width="4.2" height="6.5" rx="1" fill="#f97316" />
          </svg>
        );
      case 'slack':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M9 4v16M15 4v16M4 9h16M4 15h16" />
            <circle cx="15" cy="9" r="1.5" fill="#f97316" stroke="none" />
          </svg>
        );
      case 'asana':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="7" r="3" fill="#f97316" />
            <circle cx="7" cy="15.5" r="3" fill="currentColor" />
            <circle cx="17" cy="15.5" r="3" fill="currentColor" />
          </svg>
        );
      case 'clickup':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 10l6-5 6 5" stroke="#f97316" />
            <path d="M6.5 15c1.5 2.5 3.4 3.5 5.5 3.5s4-1 5.5-3.5" stroke="currentColor" />
          </svg>
        );
      case 'semrush':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" fill="#f97316" fillOpacity="0.18" stroke="#f97316" strokeWidth="1.8" />
            <path d="M8 14c1.5-3 4.5-4.5 8-4-1.5 3-4.5 4.5-8 4Z" fill="#f97316" />
          </svg>
        );
      case 'ahrefs':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <path d="M12 4L5 20h3.6l1.4-3.5h4L15.4 20H19L12 4Zm-1 9.5L12 9.2l1.8 4.3H11Z" fill="currentColor" />
            <circle cx="18" cy="6" r="2" fill="#f97316" />
          </svg>
        );
      case 'grammarly':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" fill="#16a34a" fillOpacity="0.14" stroke="#16a34a" strokeWidth="1.8" />
            <path d="M15.5 12H12m3.5 0a4 4 0 1 1-1.2-2.9" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'mailchimp':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="M4 7l8 6 8-6" stroke="#f97316" />
          </svg>
        );
      case 'stripe':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <path d="M16 7.5c-1.1-.6-2.5-.9-3.9-.9-2.8 0-4.6 1.3-4.6 3.5 0 4 5.5 3.3 5.5 5.4 0 .9-.8 1.4-2.1 1.4-1.5 0-3-.5-4.1-1.1v3c1.2.6 2.6.9 4.1.9 3 0 4.9-1.4 4.9-3.7 0-4.2-5.5-3.4-5.5-5.4 0-.7.7-1.2 1.8-1.2 1.3 0 2.6.4 3.9 1V7.5Z" fill="currentColor" />
          </svg>
        );
      case 'quickbooks':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#16a34a" strokeWidth="1.9" />
            <path d="M9.5 9a3 3 0 0 0 0 6v-6Zm5 6a3 3 0 0 0 0-6v6Z" fill="#16a34a" />
          </svg>
        );
      case 'coursera':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <path d="M16 8.5a5 5 0 1 0 0 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="17" cy="12" r="1.5" fill="#f97316" />
          </svg>
        );
      case '1password':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
            <rect x="10.2" y="7" width="3.6" height="10" rx="1.8" fill="#f97316" />
          </svg>
        );
      case 'protonvpn':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <path d="M12 3l8 3.5v5.5c0 4.5-3.2 8-8 9.5-4.8-1.5-8-5-8-9.5V6.5L12 3Z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M9 11l3 5 3-5H9Z" fill="#f97316" />
          </svg>
        );
      case 'zoom':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="7" width="12" height="10" rx="2.5" />
            <path d="M15 10.5l5-2.5v8l-5-2.5v-3Z" stroke="#f97316" />
          </svg>
        );
      case 'mixpanel':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <circle cx="6.5" cy="12" r="2.2" fill="currentColor" />
            <circle cx="12" cy="12" r="2.8" fill="#f97316" />
            <circle cx="17.5" cy="12" r="2.2" fill="currentColor" />
          </svg>
        );
      case 'google-analytics':
        return (
          <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
            <rect x="15.5" y="4" width="3.5" height="16" rx="1.75" fill="#f97316" />
            <rect x="10.2" y="10" width="3.5" height="10" rx="1.75" fill="#f97316" fillOpacity="0.72" />
            <circle cx="6.5" cy="18.2" r="1.8" fill="currentColor" />
          </svg>
        );
      default:
        return (
          <span className="font-display font-bold uppercase tracking-tight">
            {(software?.name || 'TV').slice(0, 2)}
          </span>
        );
    }
  };

  return (
    <div
      className={`${sizeClasses[size]} shrink-0 border border-token surface-secondary text-ink flex items-center justify-center shadow-xs ${className}`}
      aria-hidden="true"
    >
      {renderMark()}
    </div>
  );
}
