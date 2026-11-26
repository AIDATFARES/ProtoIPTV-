'use client';

import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import Icon from './Icon';
import { channelCatalog, channelCategories } from '@/data/channels';

const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /[a-z]/i.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

const catLabel = Object.fromEntries(channelCategories.map((c) => [c.id, c.label]));

/** Interactive catalog: category chips + search, synced to ?category= for shareable links. */
export default function ChannelCatalog() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const { channels } = channelCatalog;

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category');
    if (c && catLabel[c]) setCategory(c);
  }, []);

  const selectCategory = (id) => {
    setCategory(id);
    const url = new URL(window.location.href);
    if (id === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', id);
    window.history.replaceState(null, '', url);
  };

  const counts = useMemo(() => {
    const c = { all: channels.length };
    channels.forEach((ch) => (c[ch.category] = (c[ch.category] || 0) + 1));
    return c;
  }, [channels]);

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return channels.filter(
      (ch) =>
        (category === 'all' || ch.category === category) &&
        (!q || ch.name.toLowerCase().includes(q) || catLabel[ch.category]?.toLowerCase().includes(q) || ch.region?.toLowerCase().includes(q)),
    );
  }, [channels, category, deferredQuery]);

  const filtered = category !== 'all' || query.trim() !== '';
  const clear = () => {
    setQuery('');
    selectCategory('all');
  };

  return (
    <div>
      <div className="catalog-toolbar">
        <div className="search" role="search">
          <Icon name="search" />
          <label htmlFor="channel-search" className="sr-only">
            Search channels
          </label>
          <input
            id="channel-search"
            type="search"
            placeholder="Search by name, category or region"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="chip-row" role="group" aria-label="Filter by category">
          {channelCategories.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={category === c.id} onClick={() => selectCategory(c.id)}>
              {c.label} <span className="chip__count">{counts[c.id] || 0}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="catalog-meta">
        <span aria-live="polite">
          {results.length} {channelCatalog.isSample ? 'sample ' : ''}listing{results.length === 1 ? '' : 's'}
          {category !== 'all' ? ` in ${catLabel[category]}` : ''}
          {deferredQuery.trim() ? ` matching “${deferredQuery.trim()}”` : ''}
        </span>
        {filtered && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={clear}>
            Clear filters
          </button>
        )}
      </div>

      {results.length ? (
        <ul className="channel-grid" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {results.map((ch) => (
            <li key={ch.id} className="channel-card">
              <span className="channel-card__logo" aria-hidden="true">
                {initials(ch.name)}
              </span>
              <div>
                <p className="heading-style channel-card__name">{ch.name}</p>
                <p>
                  {catLabel[ch.category]}
                  {ch.region ? ` · ${ch.region}` : ''}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <Icon name="search" />
          <p>No channels match your search.</p>
          <button type="button" className="btn btn--secondary btn--sm" onClick={clear}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
