import Image from 'next/image';
import Link from 'next/link';
import Icon from './Icon';
import Reveal from './Reveal';
import { IconCard, RichText } from './ui';
import { supportedDevices } from '@/data/devices';
import { getGuide } from '@/data/guides';
import { sports, steps } from '@/data/content';

export function DeviceCard({ device, headingLevel: H = 'h3' }) {
  const guide = getGuide(device.slug);
  return (
    <article className="device-card">
      <div className="icon-badge">
        <Icon name={device.icon} />
      </div>
      <H>{device.name}</H>
      <p><RichText text={device.summary} /></p>
      {device.store && <span className="device-card__store">Apps from: {device.store}</span>}
      {guide && (
        <Link href={`/installation/${device.slug}/`} className="text-link">
          Installation guide <Icon name="arrow" />
          <span className="sr-only"> for {device.name}</span>
        </Link>
      )}
    </article>
  );
}

export function DeviceGrid({ limit, headingLevel }) {
  const list = supportedDevices().slice(0, limit);
  return (
    <div className="device-grid">
      {list.map((d, i) => (
        <Reveal key={d.slug} delay={(i % 4) * 0.05}>
          <DeviceCard device={d} headingLevel={headingLevel} />
        </Reveal>
      ))}
    </div>
  );
}

export function SportsGrid() {
  return (
    <div className="sports-grid">
      {sports.map((s, i) => (
        <Reveal key={s.id} delay={(i % 3) * 0.06} as="article" className="sport-card">
          <div className="sport-card__media">
            <Image src={s.image} alt="" width={800} height={600} sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 400px" />
          </div>
          <div className="sport-card__body">
            <h3>{s.title}</h3>
            <p><RichText text={s.text} /></p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Steps() {
  return (
    <ol className="steps" style={{ listStyle: 'none', padding: 0 }}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.n} className="step" delay={i * 0.08}>
          <span className="step__n" aria-hidden="true">{s.n}</span>
          <h3>
            <span className="sr-only">Step {s.n}: </span>
            {s.title}
          </h3>
          <p><RichText text={s.text} /></p>
          <Link href={s.href} className="text-link">
            {s.cta} <Icon name="arrow" />
          </Link>
        </Reveal>
      ))}
    </ol>
  );
}

export function CardGrid({ items, cols = 3 }) {
  return (
    <div className={`grid grid--${cols}`}>
      {items.map((f, i) => (
        <Reveal key={f.title} delay={(i % cols) * 0.06}>
          <IconCard {...f} />
        </Reveal>
      ))}
    </div>
  );
}

export function PostCard({ post, headingLevel: H = 'h3' }) {
  return (
    <article className="post-card">
      <Link href={`/blog/${post.slug}/`} className="post-card__media" tabIndex={-1} aria-hidden="true">
        <Image src={post.image} alt="" width={1200} height={800} sizes="(max-width: 700px) 100vw, 400px" />
      </Link>
      <div className="post-card__body">
        <div className="post-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readMinutes} min read</span>
        </div>
        <H>
          <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
        </H>
        <p>{post.description}</p>
        <Link href={`/blog/${post.slug}/`} className="text-link">
          Read article <Icon name="arrow" />
          <span className="sr-only">: {post.title}</span>
        </Link>
      </div>
    </article>
  );
}

export function formatDate(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
