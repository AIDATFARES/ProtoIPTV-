'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId } from 'react';

/** ProtoIPTV mark: a "P" whose bowl is a play triangle, on a violet→cyan tile. */
export function LogoMark({ className }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`pg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c5cff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#pg${id})`} />
      <rect x="18" y="15" width="7.5" height="34" rx="3.75" fill="#fff" />
      <path d="M29.5 16.2 L46.5 26.6 a2.6 2.6 0 0 1 0 4.4 L29.5 41.4 Z" fill="#fff" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ compact = false, href = '/', onNavigate }) {
  const pathname = usePathname();
  // Already on the homepage: go back to the top instead of doing nothing.
  const onClick = (e) => {
    onNavigate?.();
    if (href === '/' && pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href={href} className="logo" aria-label="ProtoIPTV — home" onClick={onClick}>
      <LogoMark />
      {!compact && (
        <span className="logo__text">
          PROTO<span className="gradient-text">IPTV</span>
        </span>
      )}
    </Link>
  );
}
