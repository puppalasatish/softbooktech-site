/* ==========================================================================
   Softbooktech — The Library (Gemini concept)
   Reads window.SB_LIBRARY (loaded via <script src="../../data/library.js">).
   Zero external requests, DPR <= 2, offscreen-paused canvas, reduced-motion safe.
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.SB_LIBRARY;
  if (!DATA) return;

  const ROOT = '../../';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const resolveUrl = (u) => {
    if (!u) return '#';
    if (/^https?:\/\//i.test(u)) return u;
    return ROOT + u.replace(/^\/+/, '');
  };

  const esc = (str) =>
    String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const highlight = (text, terms) => {
    const safe = esc(text);
    if (!terms.length) return safe;
    const pattern = terms
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|');
    return safe.replace(new RegExp('(' + pattern + ')', 'gi'), '<mark>$1</mark>');
  };

  /* ------------------------------------------------ 1. COUNT LINE & INDEX */
  const stats = DATA.stats || { scanned: 6626, reviewed_by_agents: 10, published: 264 };
  const countLineEl = $('[data-count-line] span');
  if (countLineEl) {
    countLineEl.textContent = `${stats.published.toLocaleString()} creations, triaged from ${stats.scanned.toLocaleString()} files by ${stats.reviewed_by_agents} AI agents`;
  }

  // Build flat searchable index of every creation
  const ALL_ITEMS = [];

  (DATA.flagships || []).forEach((f, idx) => {
    ALL_ITEMS.push({
      kind: 'Flagship',
      crumb: 'Flagship',
      code: `FL-0${idx + 1}`,
      title: f.title,
      desc: f.desc || '',
      url: resolveUrl(f.url),
      cat: f.cat || 'AI & Agents',
      tags: f.tags || [],
      jump: '#flagships',
    });
  });

  (DATA.episodes || []).forEach((ep, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const named = ep.title && ep.title !== 'Episode';
    const title = named ? `Ep. ${num}: ${ep.title}` : `AI Power Hour · Episode ${num} (${ep.date})`;
    ALL_ITEMS.push({
      kind: 'Episode',
      crumb: `AI Power Hour · ${ep.date}`,
      code: `EP-${num}`,
      title,
      desc: named ? `Fortnightly AI briefing — ${ep.date}.` : `Visual AI briefing page for ${ep.date}.`,
      url: resolveUrl(ep.url),
      cat: 'AI & Agents',
      tags: ['Briefing', ep.date],
      jump: '#episodes',
    });
  });

  (DATA.collections || []).forEach((col, cIdx) => {
    const colCat = col.cat || 'AI & Agents';
    (col.parts || []).forEach((part) => {
      const items = part.items || [];
      if (!items.length && part.entry) {
        ALL_ITEMS.push({
          kind: 'Collection part',
          crumb: `${col.title} · ${part.title}`,
          code: `C${cIdx + 1}`,
          title: `${part.title} — ${col.title}`,
          desc: col.desc || '',
          url: resolveUrl(part.entry),
          cat: colCat,
          tags: [part.title],
          jump: `#col-${col.id}`,
        });
      }
      items.forEach((it, iIdx) => {
        ALL_ITEMS.push({
          kind: 'Collection item',
          crumb: `${col.title} · ${part.title}`,
          code: `C${cIdx + 1}-${String(iIdx + 1).padStart(2, '0')}`,
          title: it.title,
          desc: it.desc || '',
          url: resolveUrl(it.url),
          cat: colCat,
          tags: [part.title],
          jump: `#col-${col.id}`,
        });
      });
    });
  });

  (DATA.singles || []).forEach((s, idx) => {
    ALL_ITEMS.push({
      kind: 'Single',
      crumb: `Single · ${s.cat || 'Other'}`,
      code: `SG-${String(idx + 1).padStart(2, '0')}`,
      title: s.title,
      desc: s.desc || '',
      url: resolveUrl(s.url),
      cat: s.cat || 'Other',
      tags: s.feat ? ['Featured'] : [],
      jump: '#singles',
    });
  });

  (DATA.repos || []).forEach((r, idx) => {
    ALL_ITEMS.push({
      kind: 'Repo',
      crumb: 'Open-Source Repository',
      code: `GH-0${idx + 1}`,
      title: r.title,
      desc: r.desc || '',
      url: resolveUrl(r.url),
      cat: 'Cloud & Systems',
      tags: ['GitHub'],
      jump: '#repos',
    });
  });

  ALL_ITEMS.forEach((item) => {
    item._hay = `${item.title} ${item.desc} ${item.cat} ${item.crumb} ${(item.tags || []).join(' ')}`.toLowerCase();
  });

  const totalIndexedEl = $('[data-total-indexed]');
  if (totalIndexedEl) {
    totalIndexedEl.textContent = `${ALL_ITEMS.length} searchable entries ready`;
  }

  /* ------------------------------------------ 2. LIVING BOOKSHELF & SLIP */
  const SPINE_PALETTES = [
    ['#362417', '#1d130c'],
    ['#1d2e28', '#101a16'],
    ['#2b2235', '#17121d'],
    ['#3b201b', '#20100d'],
    ['#1f2937', '#111720'],
    ['#3a2c16', '#1f170b'],
    ['#293122', '#151a12'],
    ['#332229', '#1b1115'],
    ['#222c34', '#12181d'],
    ['#3c2718', '#22150c'],
    ['#2d241b', '#19130e'],
  ];

  const SHELF_VOLUMES = [];
  (DATA.flagships || []).forEach((f, i) => {
    SHELF_VOLUMES.push({
      code: `FL-0${i + 1}`,
      shortTitle: f.title.split('—')[0].trim(),
      title: f.title,
      cat: f.cat,
      desc: f.desc,
      tags: f.tags || ['Flagship'],
      countLabel: 'Live',
      url: resolveUrl(f.url),
      jump: '#flagships',
      jumpLabel: 'See all flagships ↓',
      width: 52,
      height: 192 + (i % 3) * 12,
      palette: SPINE_PALETTES[i % SPINE_PALETTES.length],
    });
  });

  (DATA.collections || []).forEach((col, i) => {
    const total = (col.parts || []).reduce((acc, p) => acc + (p.items ? p.items.length : 0), 0);
    SHELF_VOLUMES.push({
      code: `CL-0${i + 1}`,
      shortTitle: col.title.replace(/^The\s+/i, ''),
      title: col.title,
      cat: col.cat,
      desc: col.desc,
      tags: [`${(col.parts || []).length} parts`, `${total} items`],
      countLabel: `${total}p`,
      url: resolveUrl(col.entry),
      jump: `#col-${col.id}`,
      jumpLabel: 'Browse volume ↓',
      width: total >= 100 ? 74 : total >= 40 ? 64 : 54,
      height: 205 + (i % 2) * 14,
      palette: SPINE_PALETTES[(i + 5) % SPINE_PALETTES.length],
    });
  });

  SHELF_VOLUMES.push({
    code: 'APH',
    shortTitle: 'AI Power Hour (24)',
    title: 'AI Power Hour — 24 Fortnightly Briefings',
    cat: 'AI & Agents',
    desc: 'Every visual briefing page from February to December 2026 in chronological order.',
    tags: ['24 episodes', '2026 archive'],
    countLabel: '24 ep',
    url: resolveUrl(DATA.episodes[DATA.episodes.length - 1]?.url || DATA.flagships[0]?.url),
    jump: '#episodes',
    jumpLabel: 'Open timeline ↓',
    width: 60,
    height: 200,
    palette: SPINE_PALETTES[9],
  });

  SHELF_VOLUMES.push({
    code: 'SGL',
    shortTitle: 'Singles & Guides',
    title: 'Singles & Visual Guides Compendium',
    cat: 'Visual Guides',
    desc: '34 standalone visual references, flowcharts, AI use-case explorers, templates and trackers.',
    tags: ['34 creations', '21 featured'],
    countLabel: '34',
    url: resolveUrl(DATA.singles[0]?.url),
    jump: '#singles',
    jumpLabel: 'Browse singles ↓',
    width: 58,
    height: 188,
    palette: SPINE_PALETTES[10],
  });

  const spinesHost = $('[data-spines]');
  const slipCode = $('[data-slip-code]');
  const slipCat = $('[data-slip-cat]');
  const slipTitle = $('[data-slip-title]');
  const slipDesc = $('[data-slip-desc]');
  const slipTags = $('[data-slip-tags]');
  const slipOpen = $('[data-slip-open]');
  const slipJump = $('[data-slip-jump]');

  function showSlip(vol) {
    slipCode.textContent = vol.code || 'CAT';
    slipCat.textContent = vol.cat || 'Library';
    slipTitle.textContent = vol.title;
    slipDesc.textContent = vol.desc || 'Open this creation in a new tab.';
    slipTags.innerHTML = (vol.tags || [])
      .map((t) => `<span class="slip-tag">${esc(t)}</span>`)
      .join('');
    slipOpen.href = vol.url;
    slipJump.href = vol.jump || '#flagships';
    slipJump.textContent = vol.jumpLabel || 'Jump to section ↓';
  }

  let activeSpineIdx = 0;
  function renderSpines() {
    spinesHost.innerHTML = '';
    SHELF_VOLUMES.forEach((vol, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'spine' + (idx === activeSpineIdx ? ' is-active' : '');
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', String(idx === activeSpineIdx));
      btn.style.setProperty('--w', `${vol.width}px`);
      btn.style.setProperty('--h', `${vol.height}px`);
      btn.style.setProperty('--c1', vol.palette[0]);
      btn.style.setProperty('--c2', vol.palette[1]);
      btn.innerHTML = `
        <span class="spine-code">${esc(vol.code)}</span>
        <span class="spine-title">${esc(vol.shortTitle)}</span>
        <span class="spine-count">${esc(vol.countLabel)}</span>
      `;
      const activate = () => {
        activeSpineIdx = idx;
        $$('.spine', spinesHost).forEach((el, i) => {
          el.classList.toggle('is-active', i === idx);
          el.setAttribute('aria-selected', String(i === idx));
        });
        showSlip(vol);
      };
      btn.addEventListener('mouseenter', activate);
      btn.addEventListener('focus', activate);
      btn.addEventListener('click', () => {
        activate();
        const target = $(vol.jump);
        if (target && !reduced) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (target) {
          target.scrollIntoView();
        }
      });
      spinesHost.appendChild(btn);
    });
    showSlip(SHELF_VOLUMES[0]);
  }
  renderSpines();

  // Brass lamp spotlight following cursor over the shelf alcove
  const shelfAlcove = $('[data-shelf-alcove]');
  if (shelfAlcove && finePointer && !reduced) {
    shelfAlcove.addEventListener('pointermove', (e) => {
      const r = shelfAlcove.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      shelfAlcove.style.setProperty('--lamp-x', `${x.toFixed(1)}%`);
      shelfAlcove.style.setProperty('--lamp-y', `${y.toFixed(1)}%`);
    }, { passive: true });
  }

  // Pull a random creation onto the Reading Desk Slip
  const randomBtn = $('[data-random-pick]');
  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      const pick = ALL_ITEMS[Math.floor(Math.random() * ALL_ITEMS.length)];
      if (!pick) return;
      $$('.spine', spinesHost).forEach((el) => {
        el.classList.remove('is-active');
        el.setAttribute('aria-selected', 'false');
      });
      showSlip({
        code: `RANDOM · ${pick.code}`,
        title: pick.title,
        cat: pick.cat,
        desc: pick.desc || pick.crumb,
        tags: [pick.crumb, ...(pick.tags || [])].slice(0, 3),
        url: pick.url,
        jump: pick.jump,
        jumpLabel: 'Locate in catalogue ↓',
      });
    });
  }

  /* ------------------------------------ 3. READING-ROOM LAMP CANVAS */
  (function mountLampCanvas() {
    const canvas = $('[data-lamp-canvas]');
    const room = $('#reading-room');
    if (!canvas || !room || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let lx = 0.52, ly = 0.34, tx = 0.52, ty = 0.34;
    let active = false, raf = 0, t = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = room.clientWidth;
      h = room.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      raf = 0;
      if (!active) return;
      t += 0.008;
      lx += (tx - lx) * 0.06;
      ly += (ty - ly) * 0.06;

      ctx.clearRect(0, 0, w, h);

      // Warm brass reading lamp glow
      const gx = lx * w;
      const gy = ly * h;
      const rad = Math.max(w, h) * 0.42;
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
      grad.addColorStop(0, 'rgba(232, 184, 109, 0.16)');
      grad.addColorStop(0.45, 'rgba(232, 184, 109, 0.05)');
      grad.addColorStop(1, 'rgba(11, 10, 9, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle drifting gold topographic contour lines (echoing main site lamp.js)
      ctx.lineWidth = 1;
      const lines = 7;
      for (let i = 0; i < lines; i++) {
        const baseY = h * (0.14 + (i / lines) * 0.78);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 28) {
          const wave =
            Math.sin(x * 0.0035 + t + i * 0.85) * 18 +
            Math.cos(x * 0.0018 - t * 0.7 + i) * 12;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(232, 184, 109, ${0.045 + (i % 2) * 0.025})`;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    const sync = (on) => {
      active = on && !document.hidden;
      if (active && !raf) raf = requestAnimationFrame(draw);
      if (!active && raf) { cancelAnimationFrame(raf); raf = 0; }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (finePointer) {
      room.addEventListener('pointermove', (e) => {
        const r = room.getBoundingClientRect();
        tx = (e.clientX - r.left) / Math.max(1, r.width);
        ty = (e.clientY - r.top) / Math.max(1, r.height);
      }, { passive: true });
    }
    const io = new IntersectionObserver(([entry]) => sync(entry.isIntersecting), { threshold: 0.02 });
    io.observe(room);
    document.addEventListener('visibilitychange', () => sync(active));
  })();

  /* ------------------------------------------ 4. STATE & CATEGORY FILTERS */
  let activeCat = 'All';
  let searchQuery = '';
  let singlesMode = 'all';

  // Count categories across flagships, collections, singles, episodes, repos
  const catCounts = new Map();
  ALL_ITEMS.forEach((it) => {
    catCounts.set(it.cat, (catCounts.get(it.cat) || 0) + 1);
  });

  const orderedCats = ['All', ...Array.from(catCounts.keys()).sort((a, b) => catCounts.get(b) - catCounts.get(a))];
  const filtersHost = $('[data-cat-filters]');

  function renderCategoryFilters() {
    filtersHost.innerHTML = orderedCats
      .map((cat) => {
        const count = cat === 'All' ? ALL_ITEMS.length : catCounts.get(cat);
        return `<button type="button" class="cat-pill" data-cat="${esc(cat)}" aria-pressed="${cat === activeCat}">${esc(cat)} <span>${count}</span></button>`;
      })
      .join('');

    $$('.cat-pill', filtersHost).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        $$('.cat-pill', filtersHost).forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.cat === activeCat))
        );
        applyView();
      });
    });
  }
  renderCategoryFilters();

  /* ------------------------------------------------ 5. RENDER SECTIONS */
  // I. Flagships
  const flagshipGrid = $('[data-flagship-grid]');
  const flagshipCount = $('[data-count-flagships]');
  function renderFlagships() {
    const list = (DATA.flagships || []).filter((f) => activeCat === 'All' || f.cat === activeCat);
    const sec = $('[data-section="flagships"]');
    sec.hidden = list.length === 0;
    flagshipCount.textContent = `${list.length} ${list.length === 1 ? 'work' : 'works'}`;
    flagshipGrid.innerHTML = list
      .map((f, idx) => `
        <a class="flagship-card" href="${esc(resolveUrl(f.url))}" target="_blank" rel="noopener">
          <div>
            <div class="flagship-top">
              <span>FL-0${idx + 1} · ${esc(f.cat)}</span>
              <span class="live-dot"><i></i> Live</span>
            </div>
            <h3>${esc(f.title)}</h3>
            <p>${esc(f.desc)}</p>
          </div>
          <div class="flagship-foot">
            <ul class="tag-list">${(f.tags || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
            <span class="open-cue">Open creation ↗</span>
          </div>
        </a>
      `)
      .join('');
  }

  // II. AI Power Hour 24-Episode Timeline
  const epRail = $('[data-episodes-rail]');
  function renderEpisodes() {
    const sec = $('[data-section="episodes"]');
    const show = activeCat === 'All' || activeCat === 'AI & Agents';
    sec.hidden = !show;
    if (!show) return;

    const eps = DATA.episodes || [];
    epRail.innerHTML = eps
      .map((ep, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const isNamed = ep.title && ep.title !== 'Episode';
        const title = isNamed ? ep.title : `Fortnightly AI Briefing #${num}`;
        return `
          <a class="ep-card${isNamed ? ' is-named' : ''}" href="${esc(resolveUrl(ep.url))}" target="_blank" rel="noopener">
            <div>
              <div class="ep-head">
                <span>ISSUE #${num}</span>
                <span>${isNamed ? 'Named edition' : 'Briefing'}</span>
              </div>
              <p class="ep-date">${esc(ep.date)}</p>
              <h3 class="ep-title">${esc(title)}</h3>
            </div>
            <div class="ep-foot">
              <span>Visual page</span>
              <span>Open ↗</span>
            </div>
          </a>
        `;
      })
      .join('');
  }

  $$('[data-ep-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.epView;
      epRail.classList.toggle('is-ledger', mode === 'ledger');
      $$('[data-ep-view]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.epView === mode))
      );
    });
  });

  // III. Collections (Bound volumes + interactive Part Tabs + range pills)
  const collectionsStack = $('[data-collections-stack]');
  const collectionsCount = $('[data-count-collections]');
  const colState = {}; // { [colId]: { partIdx: 0, range: '0-20' } }

  function renderPartBody(col, partIdx) {
    const part = (col.parts || [])[partIdx];
    if (!part) return '';
    const items = part.items || [];
    const st = colState[col.id] || { partIdx: 0, range: '0-20' };

    if (!items.length) {
      return `
        <div class="part-empty-entry">
          <p><strong>${esc(part.title)}</strong> — opens as a dedicated companion index page.</p>
          ${part.entry ? `<a class="col-entry-link" href="${esc(resolveUrl(part.entry))}" target="_blank" rel="noopener">Open ${esc(part.title)} ↗</a>` : ''}
        </div>
      `;
    }

    const useRanges = items.length > 24;
    let slice = items;
    let startOffset = 0;
    let rangeBar = '';

    if (useRanges) {
      const ranges = [];
      for (let s = 0; s < items.length; s += 20) {
        const e = Math.min(items.length, s + 20);
        ranges.push({ key: `${s}-${e}`, label: `${s + 1}–${e}`, s, e });
      }
      ranges.push({ key: 'all', label: `All ${items.length}`, s: 0, e: items.length });

      const chosen = ranges.find((r) => r.key === st.range) || ranges[0];
      slice = items.slice(chosen.s, chosen.e);
      startOffset = chosen.s;

      rangeBar = `
        <div class="range-pills" role="group" aria-label="Item range">
          ${ranges
            .map(
              (r) =>
                `<button type="button" class="range-pill" data-col="${esc(col.id)}" data-range="${r.key}" aria-pressed="${r.key === chosen.key}">${r.label}</button>`
            )
            .join('')}
        </div>
      `;
    }

    const entryLink = part.entry
      ? `<a class="part-entry-bar" href="${esc(resolveUrl(part.entry))}" target="_blank" rel="noopener">Open ${esc(part.title)} index ↗</a>`
      : '';

    const toolbar = rangeBar || entryLink ? `<div class="part-toolbar">${rangeBar}${entryLink}</div>` : '';

    const cards = slice
      .map((it, idx) => {
        const num = String(startOffset + idx + 1).padStart(2, '0');
        return `
          <a class="index-card" href="${esc(resolveUrl(it.url))}" target="_blank" rel="noopener">
            <div>
              <div class="card-num">
                <span>#${num}</span>
                <span>${esc(part.title)}</span>
              </div>
              <h4>${esc(it.title)}</h4>
              ${it.desc ? `<p>${esc(it.desc)}</p>` : ''}
            </div>
            <span class="card-open">Open page ↗</span>
          </a>
        `;
      })
      .join('');

    return `${toolbar}<div class="cards-grid">${cards}</div>`;
  }

  function renderCollections() {
    const list = (DATA.collections || []).filter((c) => activeCat === 'All' || c.cat === activeCat);
    const sec = $('[data-section="collections"]');
    sec.hidden = list.length === 0;
    collectionsCount.textContent = `${list.length} ${list.length === 1 ? 'collection' : 'collections'}`;

    collectionsStack.innerHTML = list
      .map((col, cIdx) => {
        if (!colState[col.id]) colState[col.id] = { partIdx: 0, range: '0-20' };
        const st = colState[col.id];
        const totalItems = (col.parts || []).reduce((sum, p) => sum + (p.items ? p.items.length : 0), 0);

        const tabs = (col.parts || [])
          .map((p, pIdx) => {
            const count = (p.items || []).length;
            return `<button type="button" class="part-tab" role="tab" data-col="${esc(col.id)}" data-part="${pIdx}" aria-selected="${pIdx === st.partIdx}">${esc(p.title)} <span>${count > 0 ? count : 'Guide'}</span></button>`;
          })
          .join('');

        return `
          <article class="col-volume" id="col-${esc(col.id)}">
            <header class="col-head">
              <div>
                <p class="col-kicker">Volume 0${cIdx + 1} · ${esc(col.cat)} · ${totalItems} pages</p>
                <h3 class="col-title">${esc(col.title)}</h3>
                <p class="col-desc">${esc(col.desc)}</p>
              </div>
              <a class="col-entry-link" href="${esc(resolveUrl(col.entry))}" target="_blank" rel="noopener">Open overview ↗</a>
            </header>
            <div class="part-tabs" role="tablist" aria-label="${esc(col.title)} parts">${tabs}</div>
            <div class="part-body" data-part-body="${esc(col.id)}">${renderPartBody(col, st.partIdx)}</div>
          </article>
        `;
      })
      .join('');
  }

  // Event delegation for collection part tabs and range pills
  collectionsStack.addEventListener('click', (e) => {
    const tab = e.target.closest('.part-tab');
    if (tab) {
      const colId = tab.dataset.col;
      const pIdx = Number(tab.dataset.part);
      const col = (DATA.collections || []).find((c) => c.id === colId);
      if (!col) return;
      colState[colId] = { partIdx: pIdx, range: '0-20' };
      const vol = tab.closest('.col-volume');
      $$('.part-tab', vol).forEach((b) =>
        b.setAttribute('aria-selected', String(Number(b.dataset.part) === pIdx))
      );
      $(`[data-part-body="${colId}"]`, vol).innerHTML = renderPartBody(col, pIdx);
      return;
    }

    const rPill = e.target.closest('.range-pill');
    if (rPill) {
      const colId = rPill.dataset.col;
      const col = (DATA.collections || []).find((c) => c.id === colId);
      if (!col) return;
      colState[colId].range = rPill.dataset.range;
      const vol = rPill.closest('.col-volume');
      $(`[data-part-body="${colId}"]`, vol).innerHTML = renderPartBody(col, colState[colId].partIdx);
    }
  });

  // IV. Singles & Visual Guides
  const singlesGrid = $('[data-singles-grid]');
  function renderSingles() {
    const sec = $('[data-section="singles"]');
    const list = (DATA.singles || []).filter((s) => {
      if (activeCat !== 'All' && s.cat !== activeCat) return false;
      if (singlesMode === 'featured' && !s.feat) return false;
      return true;
    });
    sec.hidden = list.length === 0;
    singlesGrid.innerHTML = list
      .map((s) => `
        <a class="single-card${s.feat ? ' is-feat' : ''}" href="${esc(resolveUrl(s.url))}" target="_blank" rel="noopener">
          <div>
            <div class="single-top">
              <span>${esc(s.cat)}</span>
              ${s.feat ? '<span class="feat-star">★ Featured</span>' : ''}
            </div>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.desc)}</p>
          </div>
          <div class="single-foot">
            <span>Standalone page</span>
            <span>Open ↗</span>
          </div>
        </a>
      `)
      .join('');
  }

  $$('[data-singles-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      singlesMode = btn.dataset.singlesMode;
      $$('[data-singles-mode]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.singlesMode === singlesMode))
      );
      renderSingles();
    });
  });

  // V. Open-Source Repos
  const reposGrid = $('[data-repos-grid]');
  const reposCount = $('[data-count-repos]');
  function renderRepos() {
    const sec = $('[data-section="repos"]');
    const show = activeCat === 'All' || activeCat === 'Cloud & Systems';
    sec.hidden = !show;
    if (!show) return;
    const repos = DATA.repos || [];
    reposCount.textContent = `${repos.length} repos`;
    reposGrid.innerHTML = repos
      .map((r, idx) => `
        <a class="repo-card" href="${esc(resolveUrl(r.url))}" target="_blank" rel="noopener">
          <div>
            <div class="repo-head">
              <span>REPO 0${idx + 1}</span>
              <span>GitHub</span>
            </div>
            <h3>${esc(r.title)}</h3>
            <p>${esc(r.desc)}</p>
          </div>
          <span class="repo-foot">View repository ↗</span>
        </a>
      `)
      .join('');
  }

  /* ------------------------------------------ 6. INSTANT SEARCH ENGINE */
  const searchInput = $('[data-search-input]');
  const searchClear = $('[data-search-clear]');
  const searchResultsSec = $('[data-search-results]');
  const resultsTitle = $('[data-results-title]');
  const resultsGrid = $('[data-results-grid]');
  const resetAllBtn = $('[data-reset-all]');

  function renderSearch() {
    const q = searchQuery.trim();
    searchClear.classList.toggle('is-shown', q.length > 0);
    if (!q) {
      searchResultsSec.hidden = true;
      return;
    }

    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = ALL_ITEMS.filter((item) => {
      if (activeCat !== 'All' && item.cat !== activeCat) return false;
      return terms.every((t) => item._hay.includes(t));
    });

    searchResultsSec.hidden = false;
    resultsTitle.textContent = matches.length
      ? `${matches.length} ${matches.length === 1 ? 'creation' : 'creations'} matching “${q}”${activeCat !== 'All' ? ` in ${activeCat}` : ''}`
      : `No creations matching “${q}”${activeCat !== 'All' ? ` in ${activeCat}` : ''}`;

    if (!matches.length) {
      resultsGrid.innerHTML = `<p style="margin:0;color:var(--ink-soft);">Try a broader keyword like <strong>RAG</strong>, <strong>system design</strong>, <strong>Copilot</strong>, or <strong>Day 1</strong>.</p>`;
      return;
    }

    resultsGrid.innerHTML = matches
      .slice(0, 80)
      .map((m) => `
        <a class="result-card" href="${esc(m.url)}" target="_blank" rel="noopener">
          <div>
            <div class="result-crumb">${esc(m.crumb)}</div>
            <h3>${highlight(m.title, terms)}</h3>
            ${m.desc ? `<p>${highlight(m.desc, terms)}</p>` : ''}
          </div>
          <div class="result-foot">
            <span>${esc(m.cat)}</span>
            <span>Open ↗</span>
          </div>
        </a>
      `)
      .join('');
  }

  function applyView() {
    renderSearch();
    renderFlagships();
    renderEpisodes();
    renderCollections();
    renderSingles();
    renderRepos();
  }

  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderSearch();
  });

  const clearSearch = () => {
    searchQuery = '';
    searchInput.value = '';
    renderSearch();
  };

  searchClear.addEventListener('click', () => {
    clearSearch();
    searchInput.focus();
  });

  resetAllBtn.addEventListener('click', () => {
    activeCat = 'All';
    $$('.cat-pill', filtersHost).forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.cat === 'All'))
    );
    clearSearch();
    applyView();
  });

  // Keyboard "/" focuses search, Escape clears
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (e.key === 'Escape' && (document.activeElement === searchInput || searchQuery)) {
      clearSearch();
      searchInput.blur();
    }
  });

  applyView();

  /* ------------------------------------ 7. RAIL, RIBBON, FOLIO & TONE */
  const ribbon = $('[data-ribbon]');
  const folio = $('[data-folio]');
  const navLinks = $$('[data-nav]');
  const railLinks = $$('[data-rail]');
  const sections = ['reading-room', 'flagships', 'episodes', 'collections', 'singles', 'repos']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const toned = $$('[data-tone]');
  const root = document.documentElement;
  let ticking = false;

  function onScroll() {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const maxY = Math.max(1, document.documentElement.scrollHeight - vh);
    if (ribbon) ribbon.style.setProperty('--p', Math.min(1, Math.max(0, y / maxY)).toFixed(4));

    let cur = 0;
    sections.forEach((sec, idx) => {
      if (!sec.hidden && sec.getBoundingClientRect().top <= vh * 0.42) cur = idx;
    });
    if (folio) folio.textContent = String(cur + 1).padStart(2, '0');
    navLinks.forEach((a) => a.classList.toggle('is-current', Number(a.dataset.nav) === cur));
    railLinks.forEach((a) => a.classList.toggle('is-current', Number(a.dataset.rail) === cur));

    let tone = 'dark';
    let mastTone = 'dark';
    for (const el of toned) {
      const r = el.getBoundingClientRect();
      if (r.top <= vh * 0.5 && r.bottom > vh * 0.5) tone = el.dataset.tone;
      if (r.top <= 30 && r.bottom > 30) mastTone = el.dataset.tone;
    }
    if (root.dataset.tone !== tone) root.dataset.tone = tone;
    if (root.dataset.mast !== mastTone) root.dataset.mast = mastTone;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();
})();
