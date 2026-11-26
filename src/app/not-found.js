import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'ProtoIPTV | Page Not Found' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code gradient-text">404</p>
      <h1>This page could not be found</h1>
      <p className="lead">The link may be outdated or the page may have moved.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">Go to the homepage <Icon name="arrow" /></Link>
        <Link href="/installation/" className="btn btn--secondary">Installation guides</Link>
        <Link href="/contact/" className="btn btn--ghost">Contact</Link>
      </div>
    </section>
  );
}
