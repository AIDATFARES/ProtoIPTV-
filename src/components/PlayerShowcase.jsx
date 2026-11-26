'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Icon from './Icon';
import { showcase, showcaseFilters } from '@/data/content';
import { serviceStats } from '@/lib/stats';

const stats = serviceStats;

/**
 * Horizontal strip of real player screenshots with category filters,
 * arrow/drag scrolling and a click-to-preview lightbox.
 */
export default function PlayerShowcase() {
  const [filter, setFilter] = useState('all');
  const [preview, setPreview] = useState(null); // index into `items`
  const trackRef = useRef(null);
  const dialogRef = useRef(null);
  const [playing, setPlaying] = useState(true); // user-controlled play/pause
  const [hover, setHover] = useState(false); // mouse over the strip: slow down
  const [hold, setHold] = useState(false); // touch / keyboard focus: stop
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const posRef = useRef(0); // precise (sub-pixel) scroll position for the continuous loop
  const resumeAt = useRef(0); // pause briefly after arrow clicks / manual scrolling
  const lastSet = useRef(0); // scrollLeft as last written by the animation (to tell it apart from user scrolling)

  const items = filter === 'all' ? showcase : showcase.filter((s) => s.cat === filter);
  const loop = items.length > 1;
  const strip = loop ? [...items, ...items] : items; // second copy makes the loop seamless

  /** Width of one full set of cards = where the duplicate set starts. */
  const loopWidth = useCallback(() => {
    const t = trackRef.current;
    const cards = t?.querySelectorAll('.showcase-card');
    if (!t || !loop || !cards || cards.length <= items.length) return 0;
    return cards[items.length].offsetLeft - cards[0].offsetLeft;
  }, [items.length, loop]);

  // Reset to the start when the filter changes.
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    t.scrollLeft = 0;
    posRef.current = 0;
    lastSet.current = 0;
  }, [filter]);

  // Keep manual scrolling (swipe, drag, trackpad) inside the loop and in sync with the animation.
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return undefined;
    const onScroll = () => {
      const w = loopWidth();
      if (w && t.scrollLeft > w + 1) t.scrollLeft -= w;
      if (Math.abs(t.scrollLeft - lastSet.current) > 2) {
        posRef.current = t.scrollLeft;
        resumeAt.current = performance.now() + 2500;
      }
    };
    t.addEventListener('scroll', onScroll, { passive: true });
    return () => t.removeEventListener('scroll', onScroll);
  }, [loopWidth]);

  const scrollByCard = useCallback((dir) => {
    const t = trackRef.current;
    const card = t?.querySelector('.showcase-card');
    if (!t || !card) return;
    const stepW = card.offsetWidth + 20;
    const w = loopWidth();
    if (dir < 0 && w && t.scrollLeft < stepW) t.scrollLeft += w; // wrap backwards seamlessly
    resumeAt.current = performance.now() + 3000;
    t.scrollBy({ left: dir * stepW, behavior: 'smooth' });
  }, [loopWidth]);

  // Respect "reduce motion": no auto-scroll for those users.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Only run while the strip is on screen.
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return undefined;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(t);
    return () => io.disconnect();
  }, []);

  // Continuous auto-scroll: ~45 px/s, slower while hovered, endless loop.
  const autoOn = loop && playing && !hold && visible && !reduced && preview == null;
  useEffect(() => {
    if (!autoOn) return undefined;
    const t = trackRef.current;
    if (!t) return undefined;
    posRef.current = t.scrollLeft;
    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (!document.hidden && now >= resumeAt.current) {
        const w = loopWidth();
        posRef.current += (hover ? 12 : 45) * dt;
        if (w && posRef.current >= w) posRef.current -= w;
        t.scrollLeft = posRef.current;
        lastSet.current = t.scrollLeft;
      } else {
        posRef.current = t.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoOn, hover, loopWidth, filter]);

  // Lightbox open/close via native <dialog> (focus trap + Esc for free).
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (preview != null && !d.open) d.showModal();
    if (preview == null && d.open) d.close();
  }, [preview]);

  const step = (dir) => setPreview((i) => (i == null ? i : (i + dir + items.length) % items.length));
  const current = preview != null ? items[preview] : null;

  return (
    <div className="showcase">
      <ul className="showcase-stats">
        {stats().map((s) => (
          <li key={s.label}>
            <span className="showcase-stats__value gradient-text">{s.value}</span>
            <span className="showcase-stats__label">{s.label}</span>
          </li>
        ))}
      </ul>

      <div className="showcase-bar">
        <div className="showcase-filters" role="group" aria-label="Filter screenshots">
          {showcaseFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip${filter === f.id ? ' chip--active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="showcase-nav">
          <span className="showcase-nav__hint">Swipe or use the arrows</span>
          {!reduced && (
            <button type="button" className="showcase-nav__btn" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause automatic scrolling' : 'Play automatic scrolling'} aria-pressed={!playing}>
              <Icon name={playing ? 'pause' : 'play-solid'} />
            </button>
          )}
          <button type="button" className="showcase-nav__btn" onClick={() => scrollByCard(-1)} disabled={!loop} aria-label="Previous screenshots">
            <Icon name="arrow" style={{ transform: 'rotate(180deg)' }} />
          </button>
          <button type="button" className="showcase-nav__btn" onClick={() => scrollByCard(1)} disabled={!loop} aria-label="Next screenshots">
            <Icon name="arrow" />
          </button>
        </div>
      </div>

      <ul
        className="showcase-track"
        ref={trackRef}
        aria-label="ProtoIPTV player screenshots"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHold(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
        onTouchStart={() => setHold(true)}
        onTouchEnd={() => { resumeAt.current = performance.now() + 3000; setHold(false); }}
      >
        {strip.map((s, n) => {
          const i = n % items.length;
          const clone = n >= items.length; // decorative duplicate for the seamless loop
          const Title = clone ? 'p' : 'h3';
          return (
          <li key={`${s.id}-${n}`} className="showcase-card" aria-hidden={clone || undefined} inert={clone || undefined}>
            <button type="button" className="showcase-card__media" onClick={() => setPreview(i)} aria-label={`Preview screenshot: ${s.title}`}>
              <Image src={s.image} alt={`ProtoIPTV player screenshot — ${s.title}`} width={1280} height={680} sizes="(max-width: 560px) 85vw, (max-width: 960px) 45vw, 400px" />
              <span className="showcase-card__tag"><span className="showcase-card__dot" aria-hidden="true" />{s.tag}</span>
            </button>
            <div className="showcase-card__body">
              <Title className="showcase-card__title">{s.title}</Title>
              <p className="showcase-card__text">{s.text}</p>
              <div className="showcase-card__foot">
                <span className="showcase-card__real"><Icon name="check" /> Real player screenshot</span>
                <button type="button" className="showcase-card__cta" onClick={() => setPreview(i)}>
                  Click to preview <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className="showcase-lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setPreview(null)}
        onClick={(e) => { if (e.target === dialogRef.current) setPreview(null); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
      >
        {current && (
          <figure className="showcase-lightbox__inner">
            <Image src={current.image} alt={`ProtoIPTV player screenshot — ${current.title}`} width={1280} height={680} sizes="(max-width: 1280px) 94vw, 1200px" />
            <figcaption>
              <strong>{current.title}</strong> — {current.text}
            </figcaption>
            <button type="button" className="showcase-lightbox__close" onClick={() => setPreview(null)} aria-label="Close preview"><Icon name="close" /></button>
            {items.length > 1 && (
              <>
                <button type="button" className="showcase-lightbox__arrow showcase-lightbox__arrow--prev" onClick={() => step(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="showcase-lightbox__arrow showcase-lightbox__arrow--next" onClick={() => step(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
