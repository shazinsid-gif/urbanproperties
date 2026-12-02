(() => {
  const WHATSAPP = '919591461984';
  const all = window.LISTINGS || [];
  const $ = (id) => document.getElementById(id);

  const form = $('filters');
  const grid = $('listing-grid');
  const countEl = $('results-count');
  const emptyEl = $('empty');
  const resetBtn = $('reset-filters');

  const BUDGETS = {
    buy: [
      ['', 'Any budget'],
      ['0-30000000', 'Under ₹3 Cr'],
      ['30000000-60000000', '₹3 Cr to ₹6 Cr'],
      ['60000000-100000000', '₹6 Cr to ₹10 Cr'],
      ['100000000-', 'Above ₹10 Cr']
    ],
    rent: [
      ['', 'Any budget'],
      ['0-100000', 'Under ₹1 lakh a month'],
      ['100000-200000', '₹1 to ₹2 lakh a month'],
      ['200000-', 'Above ₹2 lakh a month']
    ]
  };

  // ---------- Formatting ----------
  const inr = (n) => n.toLocaleString('en-IN');
  function formatPrice(l) {
    if (l.price == null) return 'Price on request';
    const p = l.price;
    let s;
    if (p >= 1e7) s = `₹${+(p / 1e7).toFixed(2)} Cr`;
    else if (p >= 1e5 && l.mode === 'buy') s = `₹${+(p / 1e5).toFixed(1)} lakh`;
    else if (p >= 1e5) s = `₹${+(p / 1e5).toFixed(2)} lakh`;
    else s = `₹${inr(p)}`;
    return l.mode === 'rent' ? `${s} a month` : s;
  }
  const bedsText = (l) =>
    l.type === 'Plot' ? null : l.beds == null ? 'Bedrooms on request' : `${l.beds} bedroom${l.beds === 1 ? '' : 's'}`;
  const sizeText = (l) => `${inr(l.sqft)} sq ft${l.type === 'Plot' ? ' plot' : ''}`;

  // ---------- Shortlist (saved on this device) ----------
  const KEY = 'up-shortlist';
  let shortlist = new Set(JSON.parse(localStorage.getItem(KEY) || '[]').filter((id) => all.some((l) => l.id === id)));
  const saveShortlist = () => localStorage.setItem(KEY, JSON.stringify([...shortlist]));

  function renderShortlist() {
    const tray = $('shortlist');
    const n = shortlist.size;
    tray.hidden = n === 0;
    document.body.classList.toggle('has-shortlist', n > 0);
    if (!n) return;
    $('shortlist-count').textContent = `${n} home${n === 1 ? '' : 's'} on your shortlist`;
    const lines = all.filter((l) => shortlist.has(l.id)).map((l) => `• ${l.title}${l.title.includes(l.area) ? '' : ` (${l.area})`}, ${formatPrice(l)}`);
    const text = `Hello Urban Properties, I'd like to know more about these homes:\n${lines.join('\n')}`;
    $('shortlist-send').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }

  function toggleShortlist(id) {
    shortlist.has(id) ? shortlist.delete(id) : shortlist.add(id);
    saveShortlist();
    renderShortlist();
    document.querySelectorAll(`[data-shortlist="${id}"]`).forEach(syncShortlistBtn);
    if (openId === id) syncShortlistBtn($('detail-shortlist'));
  }
  function syncShortlistBtn(btn) {
    const id = btn.dataset.shortlist;
    const on = shortlist.has(id);
    btn.setAttribute('aria-pressed', on);
    btn.textContent = on ? 'On your shortlist' : 'Add to shortlist';
  }

  // ---------- Filters ----------
  function fillSelects() {
    const areas = [...new Set(all.map((l) => l.area))].sort();
    $('fl-area').insertAdjacentHTML('beforeend', areas.map((a) => `<option>${a}</option>`).join(''));
  }
  function fillBudget(mode, keep) {
    const sel = $('fl-budget');
    sel.innerHTML = BUDGETS[mode].map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
    if (keep && BUDGETS[mode].some(([v]) => v === keep)) sel.value = keep;
  }
  function state() {
    const f = new FormData(form);
    return Object.fromEntries(['mode', 'area', 'type', 'beds', 'budget', 'sort'].map((k) => [k, f.get(k) || '']));
  }
  function applyFromURL() {
    const q = new URLSearchParams(location.search);
    const mode = q.get('mode') === 'rent' ? 'rent' : 'buy';
    form.mode.value = mode;
    fillBudget(mode, q.get('budget'));
    ['area', 'type', 'beds', 'sort'].forEach((k) => {
      const el = form.elements[k];
      if (q.get(k) && [...el.options].some((o) => o.value === q.get(k) || o.text === q.get(k))) el.value = q.get(k);
    });
  }
  function writeURL(s) {
    const q = new URLSearchParams();
    Object.entries(s).forEach(([k, v]) => { if (v && !(k === 'mode' && v === 'buy')) q.set(k, v); });
    history.replaceState(null, '', q.toString() ? `?${q}` : location.pathname);
  }

  function filtered(s) {
    let list = all.filter((l) => l.mode === s.mode);
    if (s.area) list = list.filter((l) => l.area === s.area);
    if (s.type) list = list.filter((l) => l.type === s.type);
    if (s.beds) list = list.filter((l) => l.beds == null || l.beds >= +s.beds);
    if (s.budget) {
      const [min, max] = s.budget.split('-').map((x) => (x === '' ? null : +x));
      list = list.filter((l) => l.price == null || (l.price >= (min ?? 0) && (max == null || l.price < max)));
    }
    const statusRank = { Available: 0, Upcoming: 0, 'Under offer': 1, 'Let agreed': 2 }; // stable sort keeps file order within a rank
    const byPrice = (l) => (l.price == null ? Infinity : l.price);
    if (s.sort === 'price-asc') list.sort((a, b) => byPrice(a) - byPrice(b));
    else if (s.sort === 'price-desc') list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    else if (s.sort === 'size-desc') list.sort((a, b) => b.sqft - a.sqft);
    else list.sort((a, b) => (statusRank[a.status] ?? 9) - (statusRank[b.status] ?? 9));
    return list;
  }

  // ---------- Cards ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function media(l, cls) {
    if (l.photo) return `<img class="${cls}" src="${esc(l.photo)}" alt="${esc(l.title)}" loading="lazy">`;
    return `<div class="${cls} no-photo t-${l.type.split(' ')[0].toLowerCase()}" role="img" aria-label="No public photos for ${esc(l.title)}">
      <span class="np-area">${esc(l.area)}</span><span class="np-note">Photos shared on request</span></div>`;
  }
  function card(l) {
    const facts = [l.type, bedsText(l), sizeText(l)].filter(Boolean).join(', ');
    const inactive = l.status === 'Under offer' || l.status === 'Let agreed';
    return `<article class="listing${inactive ? ' is-inactive' : ''}">
      <button class="listing-open" type="button" data-open="${l.id}" aria-label="View details: ${esc(l.title)}">
        ${media(l, 'listing-media')}
        ${l.status !== 'Available' ? `<span class="status">${esc(l.status)}</span>` : ''}
      </button>
      <div class="listing-body">
        <p class="listing-area">${esc(l.area)}</p>
        <h2 class="listing-title"><button type="button" data-open="${l.id}">${esc(l.title)}</button></h2>
        <p class="listing-facts">${esc(facts)}</p>
        <p class="listing-price">${formatPrice(l)}</p>
        <p class="listing-note"><span>Our note:</span> ${esc(l.note)}</p>
        <div class="listing-actions">
          <button class="shortlist-btn" type="button" data-shortlist="${l.id}" aria-pressed="false"></button>
          <button class="link-btn" type="button" data-open="${l.id}">Details</button>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const s = state();
    writeURL(s);
    const list = filtered(s);
    grid.innerHTML = list.map(card).join('');
    grid.querySelectorAll('[data-shortlist]').forEach(syncShortlistBtn);
    const noun = s.mode === 'rent' ? 'to rent' : 'for sale';
    countEl.textContent = `${list.length} home${list.length === 1 ? '' : 's'} ${noun}`;
    emptyEl.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    resetBtn.hidden = !(s.area || s.type || s.beds || s.budget || s.sort);
  }

  function reset() {
    const mode = form.mode.value;
    form.reset();
    form.mode.value = mode;
    fillBudget(mode);
    render();
  }

  // ---------- Detail dialog ----------
  const detail = $('detail');
  let openId = null, opener = null;
  function openDetail(id, from) {
    const l = all.find((x) => x.id === id);
    if (!l) return;
    openId = id; opener = from;
    $('detail-media').innerHTML = media(l, 'detail-img');
    $('detail-meta').textContent = `${l.area}, ${l.mode === 'rent' ? 'to rent' : 'for sale'}${l.status !== 'Available' ? `. ${l.status}` : ''}`;
    $('detail-title').textContent = l.title;
    $('detail-price').textContent = formatPrice(l);
    const facts = [['Type', l.type], ['Bedrooms', l.type === 'Plot' ? null : l.beds ?? 'On request'], [l.type === 'Plot' ? 'Plot area' : 'Built-up area', `${inr(l.sqft)} sq ft`], ['Status', l.status]];
    $('detail-facts').innerHTML = facts.filter(([, v]) => v != null).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('detail-note').textContent = l.note;
    $('detail-features').innerHTML = (l.features || []).map((f) => `<li>${esc(f)}</li>`).join('');
    const msg = `Hello Urban Properties, I'd like to know more about "${l.title}"${l.title.includes(l.area) ? '' : ` in ${l.area}`} (${formatPrice(l)}).`;
    $('detail-ask').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    const sb = $('detail-shortlist');
    sb.dataset.shortlist = id;
    syncShortlistBtn(sb);
    const link = $('detail-link');
    link.hidden = !l.link;
    if (l.link) link.href = l.link;
    detail.showModal();
    detail.scrollTop = 0;
  }
  detail.querySelector('.detail-close').addEventListener('click', () => detail.close());
  detail.addEventListener('click', (e) => { if (e.target === detail) detail.close(); });
  detail.addEventListener('close', () => { openId = null; opener?.focus(); });
  $('detail-shortlist').addEventListener('click', (e) => toggleShortlist(e.currentTarget.dataset.shortlist));

  // ---------- Wire up ----------
  grid.addEventListener('click', (e) => {
    const s = e.target.closest('[data-shortlist]');
    if (s) return toggleShortlist(s.dataset.shortlist);
    const o = e.target.closest('[data-open]');
    if (o) openDetail(o.dataset.open, o);
  });
  form.addEventListener('change', (e) => {
    if (e.target.name === 'mode') fillBudget(e.target.value);
    render();
  });
  resetBtn.addEventListener('click', reset);
  $('empty-reset').addEventListener('click', reset);
  $('shortlist-clear').addEventListener('click', () => {
    shortlist.clear(); saveShortlist(); renderShortlist();
    document.querySelectorAll('[data-shortlist]').forEach(syncShortlistBtn);
  });

  $('sample-bar').hidden = !all.some((l) => l.sample);
  fillSelects();
  applyFromURL();
  render();
  renderShortlist();
})();
