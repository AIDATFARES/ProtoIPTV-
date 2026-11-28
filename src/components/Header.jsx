'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import Icon from './Icon';
import { mainNav, mobileExtraNav } from '@/data/navigation';
import { whatsappUrl } from '@/lib/whatsapp';
import { whatsappMessages } from '@/config/site';

function isActive(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <div className="container site-header__inner">
        <Logo onNavigate={() => setOpen(false)} />
        <nav aria-label="Main">
          <ul className="nav__links">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav__actions">
          <a
            className="btn btn--wa-outline btn--sm hide-mobile"
            href={whatsappUrl(whatsappMessages.header)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" />
            WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href="/pricing/" className="btn btn--primary btn--sm hide-mobile">
            View plans
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`}>
        <nav aria-label="Mobile">
          <ul>
            {[...mainNav, ...mobileExtraNav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? 'page' : undefined}>
                  {item.label} <Icon name="arrow" width="18" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/pricing/" className="btn btn--primary btn--lg">View plans</Link>
        <a className="btn btn--wa btn--lg" href={whatsappUrl(whatsappMessages.header)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Chat on WhatsApp
        </a>
      </div>
    </header>
  );
}
