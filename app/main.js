// Real Deal — Black Friday 2026. Hash routes:
//
//   #/            the deal board, with search and filters
//   #/deal/<id>   one deal
//
// The board's state (search, category, store, discount, sort) lives in
// this session only; changing it re-renders the grid in place.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CHECKED_LABEL, deals } from './data.js';
import { applyFilters, card, deal, list, missing } from './views.js';

const app = document.getElementById('app');
const state = { q: '', category: 'All', store: 'All', minOff: 0, sort: 'discount' };

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Real Deal — Black Friday 2026`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Real Deal — Black Friday 2026';
    app.innerHTML = list(state);
    wireControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  const q = app.querySelector('#q');
  const sort = app.querySelector('#sort');
  const store = app.querySelector('#store');
  const grid = app.querySelector('.grid');
  const count = app.querySelector('.count');

  // Search re-filters the grid without a full re-render, so the input
  // keeps focus while typing.
  q.addEventListener('input', () => {
    state.q = q.value;
    refreshGrid(grid, count);
  });
  sort.addEventListener('change', () => {
    state.sort = sort.value;
    refreshGrid(grid, count);
  });
  store.addEventListener('change', () => {
    state.store = store.value;
    refreshGrid(grid, count);
  });
  app.querySelectorAll('[data-cat]').forEach((b) =>
    b.addEventListener('click', () => {
      state.category = b.dataset.cat;
      render();
    }),
  );
  app.querySelectorAll('[data-off]').forEach((b) =>
    b.addEventListener('click', () => {
      state.minOff = Number(b.dataset.off);
      render();
    }),
  );
  const clear = app.querySelector('#clear-filters');
  if (clear) {
    clear.addEventListener('click', () => {
      Object.assign(state, { q: '', category: 'All', store: 'All', minOff: 0, sort: 'discount' });
      render();
    });
  }
}

function refreshGrid(grid, count) {
  const shown = applyFilters(deals, state);
  if (!grid || !count) return;
  if (shown.length === 0) {
    grid.innerHTML = `<div class="empty"><p class="empty-title">No deal matches.</p><p>Try a different search, or clear a filter — every deal on this board is still here.</p><button type="button" class="btn" id="clear-filters">Clear all filters</button></div>`;
    const clear = grid.querySelector('#clear-filters');
    if (clear) {
      clear.addEventListener('click', () => {
        Object.assign(state, { q: '', category: 'All', store: 'All', minOff: 0, sort: 'discount' });
        render();
      });
    }
  } else {
    grid.innerHTML = shown.map(card).join('');
  }
  count.innerHTML = `Showing <strong>${shown.length}</strong> of <strong>${deals.length}</strong> deals · all prices checked ${CHECKED_LABEL}`;
}

window.addEventListener('hashchange', render);
render();
