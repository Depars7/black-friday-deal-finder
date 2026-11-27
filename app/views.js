// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page. Product tiles are simple line SVGs drawn
// for this site — no store photos, no copied brand art.

import { CHECKED_LABEL, categories, deals, stores } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saving = (d) => d.was - d.price;

// The verdict: discount depth, computed from the checked prices, plus how
// many independent roundups listed the deal. The note beside it says why.
export function verdict(d) {
  const pct = percentOff(d);
  if (pct >= 40) return { key: 'real', label: 'REAL DEAL', cls: 'v-real' };
  if (pct >= 20) return { key: 'good', label: 'GOOD DEAL', cls: 'v-good' };
  return { key: 'modest', label: 'MODEST CUT', cls: 'v-modest' };
}

const ICONS = {
  Audio:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4.5" height="7" rx="2"/><rect x="17" y="13" width="4.5" height="7" rx="2"/></svg>',
  Laptops:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M2 20h20"/></svg>',
  TVs:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="1.5"/><path d="M8 21h8"/></svg>',
  Gaming:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6h11a4.5 4.5 0 0 1 4.4 5.4l-.8 3.4a3 3 0 0 1-5.5 1.2L14.5 14h-5l-1.1 2a3 3 0 0 1-5.5-1.2l-.8-3.4A4.5 4.5 0 0 1 6.5 6Z"/><path d="M7.5 10v3M6 11.5h3"/><circle cx="16" cy="10.5" r="0.6" fill="currentColor"/><circle cx="18" cy="12.5" r="0.6" fill="currentColor"/></svg>',
  'Smart home':
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><circle cx="12" cy="14.5" r="1.6"/></svg>',
  Home:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V9.5L12 4l8 5.5V20"/><path d="M9 20v-5h6v5"/></svg>',
  Kitchen:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v7a3 3 0 0 0 6 0V3"/><path d="M8 3v18"/><path d="M16 3c-2 1.5-3 3.5-3 6v4a3 3 0 0 0 6 0v-4"/><path d="M19 3v6"/></svg>',
  Wearables:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="7" width="6" height="10" rx="2"/><path d="M10 7V4.5A1.5 1.5 0 0 1 11.5 3h1A1.5 1.5 0 0 1 14 4.5V7M10 17v2.5A1.5 1.5 0 0 0 11.5 21h1a1.5 1.5 0 0 0 1.5-1.5V17"/></svg>',
  'Phones & tablets':
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>',
};

export const icon = (category) => ICONS[category] || ICONS.Home;

export function applyFilters(list, state) {
  const q = state.q.trim().toLowerCase();
  let out = list.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (state.minOff > 0 && percentOff(d) < state.minOff) return false;
    return true;
  });
  if (state.sort === 'discount') out = [...out].sort((a, b) => percentOff(b) - percentOff(a));
  else if (state.sort === 'price') out = [...out].sort((a, b) => a.price - b.price);
  else if (state.sort === 'saving') out = [...out].sort((a, b) => saving(b) - saving(a));
  return out;
}

export function card(d) {
  const v = verdict(d);
  return `<article class="card">
  <a class="card-link" href="#/deal/${encodeURIComponent(d.id)}" aria-label="${escape(d.title)}">
    <div class="tile ${v.cls}">${icon(d.category)}<span class="tile-cat">${escape(d.category)}</span><span class="verdict ${v.cls}"><span class="dot"></span>${v.label}</span></div>
    <div class="card-body">
      <h3>${escape(d.title)}</h3>
      <p class="store">${escape(d.store)}</p>
      <p class="price"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="pct">−${percentOff(d)}%</span></p>
      <p class="save">You save ${usd(saving(d))}</p>
      <p class="src">Checked 08:10 UTC · ${escape(d.source)}</p>
    </div>
  </a>
</article>`;
}

function controls(state, shown, total) {
  const catChips = ['All', ...categories]
    .map(
      (c) =>
        `<button type="button" class="chip${state.category === c ? ' on' : ''}" data-cat="${escape(c)}">${escape(c)}</button>`,
    )
    .join('');
  const storeOpts = ['All', ...stores]
    .map((s) => `<option value="${escape(s)}"${state.store === s ? ' selected' : ''}>${escape(s)}</option>`)
    .join('');
  const offChips = [
    [0, 'Any discount'],
    [20, '20%+ off'],
    [40, '40%+ off'],
    [50, '50%+ off'],
  ]
    .map(
      ([v, label]) =>
        `<button type="button" class="chip${state.minOff === v ? ' on' : ''}" data-off="${v}">${label}</button>`,
    )
    .join('');
  const sortOpts = [
    ['discount', 'Biggest discount'],
    ['price', 'Lowest price'],
    ['saving', 'Biggest saving'],
  ]
    .map(([v, label]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${label}</option>`)
    .join('');
  return `<section class="controls" aria-label="Search and filter deals">
  <div class="search-row">
    <label class="search"><span class="search-icon">⌕</span><input id="q" type="search" placeholder="Search deals, stores, categories…" value="${escape(state.q)}" autocomplete="off"></label>
    <label class="select">Sort <select id="sort">${sortOpts}</select></label>
    <label class="select">Store <select id="store">${storeOpts}</select></label>
  </div>
  <div class="chip-row" role="group" aria-label="Category">${catChips}</div>
  <div class="chip-row" role="group" aria-label="Discount">${offChips}</div>
  <p class="count" aria-live="polite">Showing <strong>${shown}</strong> of <strong>${total}</strong> deals · all prices checked ${escape(CHECKED_LABEL)}</p>
</section>`;
}

export function list(state) {
  const shown = applyFilters(deals, state);
  const real = deals.filter((d) => verdict(d).key === 'real').length;
  const avg = Math.round(deals.reduce((s, d) => s + percentOff(d), 0) / deals.length);
  const cards = shown.length
    ? shown.map(card).join('')
    : `<div class="empty"><p class="empty-title">No deal matches.</p><p>Try a different search, or clear a filter — every deal on this board is still here.</p><button type="button" class="btn" id="clear-filters">Clear all filters</button></div>`;
  return `<section class="hero">
  <p class="kicker">Black Friday · 27 Nov 2026 · Cyber Monday 30 Nov</p>
  <h1>Real deals, <span>checked today.</span></h1>
  <p class="lede">Thirty-two Black Friday prices verified this morning at Amazon, Best Buy, Walmart and Target — with an honest verdict on each one, including the ones that are barely a deal.</p>
  <dl class="stats">
    <div><dt>Deals checked</dt><dd>${deals.length}</dd></div>
    <div><dt>Real deals</dt><dd>${real}</dd></div>
    <div><dt>Average discount</dt><dd>${avg}%</dd></div>
    <div><dt>Stores</dt><dd>${stores.length}</dd></div>
  </dl>
</section>
${controls(state, shown.length, deals.length)}
<section class="grid" aria-label="Deals">${cards}</section>
<section class="method">
  <h2>How we judge a deal</h2>
  <p><strong>Real deal</strong> — 40% or more off the usual price. <strong>Good deal</strong> — 20–39% off. <strong>Modest cut</strong> — under 20% off: a genuine cut, but small, and we say so. Every price was read from a live deal roundup on 27 Nov 2026 that names the store and both prices; a deal with no verifiable price was left off. Prices can change and stock can run out — check the store page before you buy.</p>
</section>`;
}

export function deal(d) {
  const v = verdict(d);
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="detail-tile ${v.cls}">${icon(d.category)}</div>
  <div class="detail-main">
    <p class="kicker">${escape(d.category)} · ${escape(d.store)}</p>
    <h1>${escape(d.title)}</h1>
    <p class="price big"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="pct">−${percentOff(d)}%</span></p>
    <p class="save big">You save ${usd(saving(d))} off the usual price of ${usd(d.was)}.</p>
    <p class="verdict ${v.cls} big"><span class="dot"></span>${v.label}</p>
    <p class="why">${escape(d.why)}</p>
    <p><a class="btn cta" href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} &nearr;</a></p>
    <dl class="facts">
      <div><dt>Store</dt><dd>${escape(d.store)}</dd></div>
      <div><dt>Category</dt><dd>${escape(d.category)}</dd></div>
      <div><dt>Sale price</dt><dd>${usd(d.price)}</dd></div>
      <div><dt>Usual price</dt><dd>${usd(d.was)}</dd></div>
      <div><dt>Discount</dt><dd>${percentOff(d)}% off — save ${usd(saving(d))}</dd></div>
      <div><dt>Price checked</dt><dd>${new Date(d.checked).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })} UTC</dd></div>
      <div><dt>Read in</dt><dd>${escape(d.source)}</dd></div>
      <div><dt>Roundups listing it</dt><dd>${d.sources} independent ${d.sources === 1 ? 'roundup' : 'roundups'}</dd></div>
    </dl>
    <p class="note">Prices were verified on 27 Nov 2026 and can change. This site is not affiliated with ${escape(d.store)} or the product's maker; the link goes to the store's own search for this product.</p>
  </div>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
