'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const deviceLabel = (n) => `${n} device${n > 1 ? 's' : ''}`;

/** Accessible 1/2-device segmented control (radiogroup with arrow-key support). */
export function DeviceSelector({ value, onChange }) {
  const opts = pricingConfig.deviceOptions;
  const idx = opts.indexOf(value);
  const refs = useRef([]);

  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + opts.length) % opts.length;
    onChange(opts[next]);
    refs.current[next]?.focus();
  };

  return (
    <div
      className="pricing-toggle"
      role="radiogroup"
      aria-label="Number of devices"
      style={{ '--index': idx, '--count': opts.length }}
      onKeyDown={onKey}
    >
      <span className="pricing-toggle__thumb" aria-hidden="true" />
      {opts.map((n, i) => (
        <button
          key={n}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === n}
          tabIndex={value === n ? 0 : -1}
          onClick={() => onChange(n)}
        >
          <Icon name={n > 1 ? 'screens' : 'tv'} />
          {deviceLabel(n)}
        </button>
      ))}
    </div>
  );
}

function PlanCard({ duration, devices, highlighted, badge, features, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null && duration.months > 1 ? formatMoney(price / duration.months) : null;
  const planLabel = `${duration.label}`;
  const saving = savingsVsShortest(devices, duration.id);

  return (
    <article className={`plan-card${highlighted ? ' plan-card--highlight' : ''}`} aria-label={`${planLabel} plan, ${deviceLabel(devices)}`}>
      {badge && <span className="plan-card__badge">{badge}</span>}
      <div className="plan-card__label">ProtoIPTV</div>
      <H>{planLabel}</H>
      <div className="plan-card__devices">
        <Icon name={devices > 1 ? 'screens' : 'tv'} />
        {devices} simultaneous connection{devices > 1 ? 's' : ''}
      </div>

      <div className="plan-price">
        {formatted ? (
          <>
            <div>
              {discount && <span className="plan-price__was">{formatMoney(discount.compareAt)}</span>}
              <span className="plan-price__amount">{formatted}</span>
            </div>
            {perMonth && <div className="plan-price__note">≈ {perMonth} per month</div>}
            {discount && <span className="tag tag--cyan plan-price__save">{Math.round((discount.saved / discount.compareAt) * 100)}% off — save {formatMoney(discount.saved)}</span>}
            {!discount && saving && <span className="tag tag--cyan plan-price__save">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
          </>
        ) : (
          <>
            <span className="plan-price__amount plan-price__amount--request">Price on request</span>
            <div className="plan-price__note">Ask on WhatsApp for the current price</div>
          </>
        )}
      </div>

      <ul className="plan-features">
        <li>
          <Icon name="check" /> {duration.months} month{duration.months > 1 ? 's' : ''} of access
        </li>
        <li>
          <Icon name="check" /> Watch on {deviceLabel(devices)} at the same time
        </li>
        {features.map((f) => (
          <li key={f.text}>
            <Icon name="check" /> {f.text}
          </li>
        ))}
      </ul>

      <div className="plan-card__actions">
        <Link
          href={`/order/?plan=${duration.id}&devices=${devices}`}
          className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`}
        >
          Choose {planLabel}
        </Link>
        <a
          className="btn btn--wa-outline btn--block btn--sm"
          href={whatsappUrl(whatsappMessages.plan(planLabel, devices))}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" /> Ask about this plan
          <span className="sr-only"> (opens WhatsApp in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

/** Full pricing block: selector + cards. Syncs the device choice to ?devices= on the pricing page. */
/** @param {{ syncUrl?: boolean, planHeading?: 'h2' | 'h3' }} props — use h2 when the plans are the page's main sections. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [switching, setSwitching] = useState(false);
  const durations = activeDurations();
  const features = planFeatures();

  useEffect(() => {
    if (!syncUrl) return;
    const d = Number(new URLSearchParams(window.location.search).get('devices'));
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
  }, [syncUrl]);

  const change = (n) => {
    if (n === devices) return;
    setSwitching(true);
    setTimeout(() => {
      setDevices(n);
      setSwitching(false);
    }, 140);
    if (syncUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set('devices', String(n));
      window.history.replaceState(null, '', url);
    }
  };

  return (
    <div>
      <div className="pricing-head">
        <DeviceSelector value={devices} onChange={change} />
      </div>
      <p className="sr-only" aria-live="polite">
        Showing plans for {deviceLabel(devices)}.
      </p>
      <div className={`plans-grid${switching ? ' is-switching' : ''}`} style={{ '--plans': Math.min(durations.length, 5) }}>
        {durations.map((d) => (
          <PlanCard
            key={d.id}
            duration={d}
            devices={devices}
            features={features}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
    </div>
  );
}
