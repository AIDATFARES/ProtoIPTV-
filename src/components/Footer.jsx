import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">ProtoIPTV</Link> is a <Link href="/features/">premium IPTV service</Link> with live TV in up to 4K, <Link href="/pricing/">clear plans</Link> of 3, 6 or 12 months and <Link href="/support/">24/7 support</Link> on WhatsApp.
            </p>
            <WhatsAppButton message={whatsappMessages.footer} size="sm">
              Chat on WhatsApp
            </WhatsAppButton>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={col.title}>
              <p className="heading-style footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} ProtoIPTV. All rights reserved.</p>
          <p>
            Device and app names are trademarks of their respective owners and are mentioned only to describe compatibility.
          </p>
        </div>
      </div>
    </footer>
  );
}
