/* The Library — Claude concept. Vanilla, no build, no network requests. */
(function () {
  'use strict';

  var L = window.SB_LIBRARY;
  if (!L) return;

  var BASE = '../../';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ------------------------------------------------------------ helpers */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function url(u) { return /^https?:\/\//i.test(u) ? u : BASE + u; }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    var t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function fold(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  var LINK = ' target="_blank" rel="noopener"';

  /* ------------------------------------------------- palette per shelf */
  var CAT_COLOR = {
    'AI & Agents': '#2b4f7a', 'GitHub Copilot': '#3a3550', 'AI Courses': '#26337f',
    'Interview Prep': '#6e2a1e', 'Tools & Trackers': '#4d5a26', 'Engineering Leadership': '#6b3b2a',
    'Cloud & Systems': '#1f4a63', 'Health & Life': '#2f6b4a', 'Other': '#5a5248',
    'AI Power Hour': '#b8422c', 'Open source': '#8a8170'
  };
  var SHORT = {
    'ai-course': ['GenAI · 60 days', 'LLM · 60 days', 'Shorts'],
    'genai-handbook': ['Handbook'],
    'interview-kit': ['System design', 'Machine coding', 'DSA patterns', 'GenAI Q&A', 'Cheat sheets'],
    'dsa-design': ['DSA & Design']
  };
  var CODE = {
    'ai-course': ['GA', 'LB', 'YS'], 'genai-handbook': ['GH'],
    'interview-kit': ['HLD', 'LLD', 'DSA', 'GQA', 'CS'], 'dsa-design': ['DD']
  };
  var COL_COLORS = {
    'ai-course': ['#26337f', '#1f4a63', '#26337f'], 'genai-handbook': ['#1f5a3f'],
    'interview-kit': ['#6e2a1e', '#7a4a1c', '#4b2d5c', '#2c3a6e', '#5a5248'], 'dsa-design': ['#3f3560']
  };

  /* ----------------------------------------------------- normalise data */
  var items = [], groups = [];
  function group(key, short, label, color) { var g = { key: key, short: short, label: label, color: color, items: [] }; groups.push(g); return g; }
  function add(g, o) { o.i = items.length; o.group = g; items.push(o); g.items.push(o); return o; }

  var gF = group('flagships', 'Flagships', 'Flagships', '#e8b86d');
  L.flagships.forEach(function (f, n) {
    add(gF, { kind: 'flag', title: f.title, desc: f.desc, url: url(f.url), cat: f.cat, call: 'FL·' + pad(n + 1, 2), tags: f.tags || [], live: f.kind === 'live', c: shade('#3d1a14', hash(f.id) * .12) });
  });

  var gE = group('power-hour', 'Power Hour', 'AI Power Hour', '#b8422c');
  L.episodes.forEach(function (e, n) {
    var plain = !e.title || e.title === 'Episode';
    add(gE, { kind: 'ep', title: plain ? 'AI Power Hour — ' + e.date : e.title, short: plain ? e.date : e.title, desc: 'AI Power Hour episode, ' + e.date + '.', date: e.date, plain: plain, url: url(e.url), cat: 'AI Power Hour', call: 'PH·' + pad(n + 1, 2), c: shade('#ddd0b4', -hash(e.url) * .1) });
  });

  L.collections.forEach(function (col, ci) {
    col.parts.forEach(function (p, pi) {
      var short = (SHORT[col.id] || [])[pi] || p.title;
      var label = col.parts.length > 1 ? col.title + ' — ' + p.title : col.title;
      var base = (COL_COLORS[col.id] || [])[pi] || CAT_COLOR[col.cat] || '#5a5248';
      var g = group(col.id + '-' + pi, short, label, base);
      g.col = col; g.part = p;
      var code = (CODE[col.id] || [])[pi] || ('C' + (ci + 1) + '.' + (pi + 1));
      p.items.forEach(function (it, n) {
        add(g, { kind: 'lesson', title: it.title, desc: it.desc, url: url(it.url), cat: col.cat, call: code + '·' + pad(n + 1, p.items.length > 99 ? 3 : 2), c: shade(base, (hash(it.url) - .5) * .22) });
      });
    });
  });

  var gS = group('singles', 'Singles', 'Single pages', '#5a5248');
  L.singles.forEach(function (s, n) {
    add(gS, { kind: 'single', title: s.title, desc: s.desc, url: url(s.url), cat: s.cat || 'Other', feat: !!s.feat, call: 'SG·' + pad(n + 1, 2), c: shade(CAT_COLOR[s.cat] || '#5a5248', (hash(s.id || s.url) - .5) * .25) });
  });

  var gR = group('repos', 'Open source', 'Open source on GitHub', '#8a8170');
  L.repos.forEach(function (r, n) {
    add(gR, { kind: 'repo', title: r.title, desc: r.desc, url: url(r.url), cat: 'Open source', call: 'OS·' + pad(n + 1, 2), c: shade('#1e1c1a', hash(r.url) * .08) });
  });

  items.forEach(function (o) {
    o.hay = fold([o.title, o.desc, o.group.label, o.cat, o.date, o.call].join(' '));
    o.ft = fold(o.title);
    o.words = ' ' + o.hay.replace(/[^a-z0-9]+/g, ' ');
    o.fw = ' ' + o.ft.replace(/[^a-z0-9]+/g, ' ');
  });

  var TOTAL = items.length;
  var st = L.stats || {};
  var fmt = function (n) { return Number(n).toLocaleString('en-US'); };

  /* --------------------------------------------------------- count line */
  var countEl = $('[data-count-line]');
  if (countEl && st.published) {
    countEl.innerHTML = '<span><b>' + fmt(st.published) + '</b> creations,</span> <span>triaged from <b>' + fmt(st.scanned) + '</b> files</span> <span>by <b>' + fmt(st.reviewed_by_agents) + '</b> AI agents.</span>';
  }
  var colo = $('[data-colo-count]');
  if (colo && st.published) colo.textContent = st.reviewed_by_agents + ' AI agents read ' + fmt(st.scanned) + ' HTML files and kept ' + fmt(st.published) + '. They sit on this shelf with ' + L.repos.length + ' open-source repos.';
  var qEl = $('[data-q]');
  qEl.placeholder = 'Search ' + TOTAL + ' titles — try “RAG”';

  /* ------------------------------------------------------ breadth ledger */
  var LEDGER = { 'ai-course': 'AI course lessons', 'genai-handbook': 'GenAI handbook chapters', 'interview-kit': 'interview kit pages', 'dsa-design': 'DSA & design chapters' };
  var led = [[gF.items.length, 'flagship sites', '#flagships'], [gE.items.length, 'AI Power Hour episodes', '#power-hour']];
  L.collections.forEach(function (col) {
    var n = 0; col.parts.forEach(function (p) { n += p.items.length; });
    var sub = col.id === 'interview-kit' && col.parts[0] ? ' · ' + col.parts[0].items.length + ' system designs' : '';
    led.push([n, (LEDGER[col.id] || col.title) + sub, '#vol-' + col.id]);
  });
  led.push([gS.items.length, 'single pages', '#singles'], [gR.items.length, 'open-source repos', '#repos']);
  $('[data-ledger]').innerHTML = '<p class="kicker">On the shelves</p><ol>' + led.map(function (r) {
    return '<li><a href="' + r[2] + '"><b>' + r[0] + '</b><span>' + esc(r[1]) + '</span></a></li>';
  }).join('') + '</ol>';

  /* ============================================================ THE WALL */
  var wall = $('[data-wall]'), wrap = $('[data-wall-wrap]');
  var html = '';
  groups.forEach(function (g) {
    if (!g.items.length) return;
    html += '<span class="bk" style="--c:' + g.color + '" aria-hidden="true"><span class="bk-in">' + esc(g.short) + ' <b>' + g.items.length + '</b></span></span>';
    g.items.forEach(function (o) {
      var h = hash(o.url + o.title), w, hgt, cls = 'sp k-' + o.kind, extra = '';
      if (o.kind === 'flag') { w = 46; hgt = .97; }
      else if (o.kind === 'ep') { w = 15; hgt = .62 + h * .1; extra = '--tc:#2a231c;--band:rgba(184,66,44,.7);'; }
      else if (o.kind === 'repo') { w = 34; hgt = .7 + h * .08; extra = '--tc:#e8b86d;--band:rgba(232,184,109,.25);'; }
      else if (o.kind === 'single') { w = 22 + Math.round(h * 10); hgt = .78 + h * .17; }
      else { w = 15 + Math.round(h * 7); hgt = .74 + ((h * 7.3) % 1) * .2; }
      if (o.feat) extra += '--band:rgba(232,184,109,.9);';
      var label = o.kind === 'ep' ? o.short : o.title;
      html += '<a class="' + cls + '" href="' + esc(o.url) + '"' + LINK + ' tabindex="-1" data-i="' + o.i + '" aria-label="' + esc(o.title + ' — ' + o.group.label) + '" style="--w:' + w + 'px;--h:' + hgt.toFixed(3) + ';--c:' + o.c + ';' + extra + '"><span class="sp-b"><span class="sp-t">' + esc(label) + '</span></span></a>';
    });
  });
  wall.innerHTML = html;
  var spines = Array.prototype.slice.call(wall.querySelectorAll('.sp'));
  var roving = 0;
  spines[0].tabIndex = 0;
  function markTiny() {
    var s = parseFloat(getComputedStyle(document.body).getPropertyValue('--s')) || 1;
    spines.forEach(function (el) { el.classList.toggle('tiny', parseFloat(el.style.getPropertyValue('--w')) * s < 12); });
  }
  markTiny();

  /* ------------------------------------------------ the lamp + dust */
  var lamp = $('[data-lamp]'), dust = $('[data-dust]'), ctx = dust.getContext('2d');
  var W = 0, H = 0, dpr = 1, lr = 190;
  var cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0 }, pointerIn = false, lastMove = 0, visible = false, raf = 0, wander = true;
  var motes = [];

  function size() {
    var r = wrap.getBoundingClientRect();
    W = r.width; H = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    dust.width = Math.round(W * dpr); dust.height = Math.round(H * dpr);
    lr = Math.max(110, Math.min(220, W * .16));
    wrap.style.setProperty('--lr', lr + 'px');
    if (!cur.x) { cur.x = tgt.x = W * .5; cur.y = tgt.y = Math.min(H * .4, 200); place(); }
    markTiny();
  }
  function place() { lamp.style.transform = 'translate3d(' + cur.x.toFixed(1) + 'px,' + cur.y.toFixed(1) + 'px,0)'; }

  function seedMote(m) {
    var a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * lr * .95;
    m = m || {};
    m.ox = Math.cos(a) * d; m.oy = Math.sin(a) * d;
    m.vx = (Math.random() - .5) * .12; m.vy = -.05 - Math.random() * .14;
    m.r = .5 + Math.random() * 1.3; m.tw = Math.random() * 6.28;
    return m;
  }
  for (var k = 0; k < 42; k++) motes.push(seedMote());

  function drawDust(t) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      m.ox += m.vx; m.oy += m.vy;
      var d = Math.sqrt(m.ox * m.ox + m.oy * m.oy);
      if (d > lr) { seedMote(m); continue; }
      var a = (1 - d / lr) * (.45 + .35 * Math.sin(t * .002 + m.tw));
      ctx.fillStyle = 'rgba(255,214,150,' + a.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(cur.x + m.ox, cur.y + m.oy, m.r, 0, 6.283); ctx.fill();
    }
  }

  function frame(t) {
    raf = 0;
    if (!visible || document.hidden) return;
    if (wander && !pointerIn && t - lastMove > 2600 && !reduced.matches) {
      tgt.x = W * (.5 + .42 * Math.sin(t * .00021));
      tgt.y = H * (.48 + .38 * Math.sin(t * .00033 + 1.3));
    }
    var k2 = reduced.matches ? 1 : .14;
    cur.x += (tgt.x - cur.x) * k2; cur.y += (tgt.y - cur.y) * k2;
    place();
    if (!reduced.matches) { drawDust(t); raf = requestAnimationFrame(frame); }
  }
  function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }

  wrap.addEventListener('pointermove', function (e) {
    var r = wrap.getBoundingClientRect();
    tgt.x = e.clientX - r.left; tgt.y = e.clientY - r.top;
    pointerIn = true; lastMove = performance.now(); kick();
  });
  wrap.addEventListener('pointerleave', function () { pointerIn = false; lastMove = performance.now(); });

  function lampTo(el) {
    var r = wrap.getBoundingClientRect(), s = el.getBoundingClientRect();
    tgt.x = s.left - r.left + s.width / 2; tgt.y = s.top - r.top + s.height * .55;
    lastMove = performance.now(); kick();
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; kick(); }).observe(wrap);
  } else { visible = true; }
  document.addEventListener('visibilitychange', kick);
  if (window.ResizeObserver) new ResizeObserver(function () { size(); if (reduced.matches) place(); }).observe(wrap);
  else window.addEventListener('resize', size);
  size();
  if (reduced.matches) ctx.clearRect(0, 0, dust.width, dust.height);
  reduced.addEventListener && reduced.addEventListener('change', function () { ctx.clearRect(0, 0, dust.width, dust.height); kick(); });

  /* ---------------------------------------------- peek: the index card */
  var peek = $('[data-peek]'), peekOpen = $('[data-peek-open]'), peekI = -1, pinned = false, lastPtr = 'mouse';
  function showPeek(el, pin) {
    var o = items[+el.dataset.i];
    if (peekI !== o.i) {
      $('[data-peek-call]').textContent = o.call;
      $('[data-peek-shelf]').textContent = o.group.short;
      $('[data-peek-title]').textContent = o.title;
      $('[data-peek-desc]').textContent = o.desc || '';
      peekOpen.href = o.url;
      peek.style.setProperty('--c', o.kind === 'ep' ? '#b8422c' : o.c);
    }
    spines.forEach(function (s) { s.classList.remove('is-peek'); });
    el.classList.add('is-peek');
    peekI = o.i; pinned = !!pin;
    peek.classList.toggle('is-pinned', pinned);
    peek.setAttribute('aria-hidden', pinned ? 'false' : 'true');
    peekOpen.tabIndex = pinned ? 0 : -1;
    peek.classList.add('is-on');
    var r = el.getBoundingClientRect(), pw = peek.offsetWidth, ph = peek.offsetHeight, vw = document.documentElement.clientWidth;
    var x = Math.max(10, Math.min(vw - pw - 10, r.left + r.width / 2 - pw / 2));
    var y = r.top - ph - 14;
    if (y < 70) y = r.bottom + 10;
    peek.style.setProperty('--px', x + 'px'); peek.style.setProperty('--py', y + 'px');
  }
  function hidePeek() {
    peek.classList.remove('is-on', 'is-pinned'); pinned = false; peekI = -1;
    peek.setAttribute('aria-hidden', 'true'); peekOpen.tabIndex = -1;
    spines.forEach(function (s) { s.classList.remove('is-peek'); });
  }
  wall.addEventListener('pointerdown', function (e) { lastPtr = e.pointerType || 'mouse'; });
  wall.addEventListener('pointerover', function (e) {
    if (e.pointerType === 'touch') return;
    var el = e.target.closest('.sp'); if (el) showPeek(el, false);
  });
  wall.addEventListener('pointerleave', function () { if (!pinned) hidePeek(); });
  wall.addEventListener('click', function (e) {
    var el = e.target.closest('.sp'); if (!el) return;
    if (lastPtr === 'touch' && !(pinned && peekI === +el.dataset.i)) {
      e.preventDefault(); showPeek(el, true); lampTo(el);
    }
    lastPtr = 'mouse';
  });
  document.addEventListener('pointerdown', function (e) {
    if (pinned && !e.target.closest('.sp') && !e.target.closest('[data-peek]')) hidePeek();
  });
  window.addEventListener('scroll', function () { if (peekI > -1 && !pinned) hidePeek(); else if (pinned) hidePeek(); }, { passive: true });

  /* keyboard: one tab stop, arrows walk the shelf */
  function focusSpine(n) {
    n = Math.max(0, Math.min(spines.length - 1, n));
    spines[roving].tabIndex = -1; roving = n; spines[n].tabIndex = 0;
    spines[n].focus({ preventScroll: false });
  }
  function rowStep(dir) {
    var a = spines[roving], ax = a.offsetLeft + a.offsetWidth / 2, at = a.offsetTop, best = -1, bd = 1e9, row = null;
    for (var i = roving + dir; i >= 0 && i < spines.length; i += dir) {
      var s = spines[i];
      if (s.offsetTop === at) continue;
      if (row === null) row = s.offsetTop;
      if (s.offsetTop !== row) break;
      var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - ax);
      if (d < bd) { bd = d; best = i; }
    }
    if (best > -1) focusSpine(best);
  }
  wall.addEventListener('keydown', function (e) {
    var map = { ArrowRight: 1, ArrowLeft: -1 };
    if (e.key in map) { e.preventDefault(); focusSpine(roving + map[e.key]); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); rowStep(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); rowStep(-1); }
    else if (e.key === 'Home') { e.preventDefault(); focusSpine(0); }
    else if (e.key === 'End') { e.preventDefault(); focusSpine(spines.length - 1); }
    else if (e.key === 'Escape') hidePeek();
  });
  wall.addEventListener('focusin', function (e) {
    var el = e.target.closest('.sp'); if (!el) return;
    var n = spines.indexOf(el);
    if (n !== roving) { spines[roving].tabIndex = -1; roving = n; el.tabIndex = 0; }
    showPeek(el, false); lampTo(el);
  });
  wall.addEventListener('focusout', function (e) { if (!wall.contains(e.relatedTarget)) hidePeek(); });

  /* =========================================================== FINDING */
  var catsEl = $('[data-cats]'), statusEl = $('[data-status]'), results = $('[data-results]'), list = $('[data-results-list]'), more = $('[data-more]'), room = $('[data-room]');
  var finder = $('[data-finder]');
  function finderH() { room.style.setProperty('--fh', finder.offsetHeight + 'px'); }
  if (window.ResizeObserver) new ResizeObserver(finderH).observe(finder); else finderH();
  var catCount = {};
  items.forEach(function (o) { catCount[o.cat] = (catCount[o.cat] || 0) + 1; });
  var cats = Object.keys(catCount).sort(function (a, b) { return catCount[b] - catCount[a]; });
  catsEl.innerHTML = '<button type="button" class="cat" aria-pressed="true" data-cat="">All <small>' + TOTAL + '</small></button>' +
    cats.map(function (c) { return '<button type="button" class="cat" aria-pressed="false" data-cat="' + esc(c) + '" style="--c:' + (CAT_COLOR[c] ? shade(CAT_COLOR[c], .25) : '#e8b86d') + '"><i></i>' + esc(c) + ' <small>' + catCount[c] + '</small></button>'; }).join('');

  var state = { q: '', cat: '', limit: 40 };
  function mark(text, toks) {
    if (!toks.length) return esc(text);
    var f = fold(text), out = '', i = 0, hits = [], loose = [];
    toks.forEach(function (t) {
      var p = f.indexOf(t);
      while (p > -1 && t) { (p === 0 || !/[a-z0-9]/.test(f[p - 1]) ? hits : loose).push([p, p + t.length]); p = f.indexOf(t, p + t.length); }
    });
    if (!hits.length) hits = loose;
    if (!hits.length) return esc(text);
    hits.sort(function (a, b) { return a[0] - b[0]; });
    hits.forEach(function (h) {
      if (h[0] < i) return;
      out += esc(text.slice(i, h[0])) + '<mark>' + esc(text.slice(h[0], h[1])) + '</mark>'; i = h[1];
    });
    return out + esc(text.slice(i));
  }

  function run(opts) {
    var toks = fold(state.q).split(/\s+/).filter(Boolean);
    var active = toks.length > 0 || !!state.cat;
    var found = [];
    // prefer word-start matches ("rag" finds RAG, not "storage"); fall back to any substring
    function search(wordStart) {
      var out = [];
      items.forEach(function (o) {
        if (state.cat && o.cat !== state.cat) return;
        var sc = 0;
        for (var i = 0; i < toks.length; i++) {
          var t = toks[i], hay = wordStart ? o.words : o.hay, ft = wordStart ? o.fw : o.ft, key = wordStart ? ' ' + t : t;
          if (hay.indexOf(key) < 0) return;
          sc += ft.indexOf(key) === 0 ? 12 : (ft.indexOf(key) > -1 ? 7 : 2);
        }
        if (o.kind === 'flag') sc += 3;
        out.push({ o: o, s: sc });
      });
      return out;
    }
    if (active) {
      found = search(true);
      if (!found.length && toks.length) found = search(false);
      found.sort(function (a, b) { return b.s - a.s || a.o.i - b.o.i; });
    }
    var hitSet = {};
    found.forEach(function (f) { hitSet[f.o.i] = 1; });
    spines.forEach(function (el) { el.classList.toggle('is-hit', !!hitSet[el.dataset.i]); });
    wrap.classList.toggle('is-finding', active);
    room.classList.toggle('is-finding', active);
    results.hidden = !active;

    if (active) {
      var shown = found.slice(0, state.limit);
      list.innerHTML = shown.length ? shown.map(function (f) {
        var o = f.o;
        return '<li class="hit"><a href="' + esc(o.url) + '"' + LINK + ' style="--c:' + (o.kind === 'ep' ? '#b8422c' : shade(o.c, .15)) + '">' +
          '<span class="hit-meta">' + esc(o.call) + ' · ' + esc(o.group.label) + '</span>' +
          '<span class="hit-title">' + mark(o.title, toks) + '</span>' +
          (o.desc ? '<span class="hit-desc">' + mark(o.desc, toks) + '</span>' : '') + '</a></li>';
      }).join('') : '<li class="empty">No book on the shelf matches that. <button type="button" data-clear>Clear the search</button></li>';
      more.hidden = found.length <= state.limit;
      more.textContent = 'Show all ' + found.length;
      statusEl.innerHTML = '<b>' + found.length + '</b> of ' + TOTAL + ' books lit' + (state.cat ? ' in ' + esc(state.cat) : '') + ' · Esc clears';
      if (opts && opts.lamp && found.length && !pointerIn) {
        var first = spines[found[0].o.i];
        if (first) lampTo(first);
      }
    } else {
      list.innerHTML = '';
      statusEl.innerHTML = TOTAL + ' books on the shelf · press <b>/</b> to search';
    }
    var u = new URL(location.href);
    if (state.q) u.searchParams.set('q', state.q); else u.searchParams.delete('q');
    history.replaceState(null, '', u);
  }

  var tmr = 0;
  qEl.addEventListener('input', function () {
    state.q = qEl.value.trim(); state.limit = 40;
    clearTimeout(tmr); tmr = setTimeout(function () { tmr = 0; run({ lamp: true }); }, 60);
  });
  qEl.addEventListener('keydown', function (e) {
    if ((e.key === 'ArrowDown' || e.key === 'Enter') && tmr) { clearTimeout(tmr); tmr = 0; run({ lamp: true }); }
    if (e.key === 'Escape') { if (qEl.value) { e.preventDefault(); clearAll(); } else qEl.blur(); }
    if (e.key === 'ArrowDown') { var a = list.querySelector('a'); if (a) { e.preventDefault(); a.focus(); } }
    if (e.key === 'Enter') { var b = list.querySelector('a'); if (b) b.click(); }
  });
  list.addEventListener('keydown', function (e) {
    var links = Array.prototype.slice.call(list.querySelectorAll('a')), n = links.indexOf(document.activeElement);
    if (n < 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); (links[n + 1] || links[n]).focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); n ? links[n - 1].focus() : qEl.focus(); }
    if (e.key === 'Escape') { e.preventDefault(); qEl.focus(); }
  });
  catsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.cat'); if (!b) return;
    state.cat = b.dataset.cat; state.limit = 40;
    catsEl.querySelectorAll('.cat').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    run({ lamp: true });
  });
  function clearAll() {
    qEl.value = ''; state.q = ''; state.cat = ''; state.limit = 40;
    catsEl.querySelectorAll('.cat').forEach(function (x, i) { x.setAttribute('aria-pressed', String(i === 0)); });
    run(); qEl.focus();
  }
  results.addEventListener('click', function (e) {
    if (e.target.closest('[data-clear]')) clearAll();
  });
  more.addEventListener('click', function () { state.limit = 1e4; run(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    e.preventDefault(); qEl.focus({ preventScroll: true }); qEl.select();
    $('[data-finder]').scrollIntoView({ block: 'start', behavior: reduced.matches ? 'auto' : 'smooth' });
  });

  /* ========================================================= SECTIONS */
  // flagships
  $('[data-flagships]').innerHTML = gF.items.map(function (o, n) {
    return '<li><a class="fl" href="' + esc(o.url) + '"' + LINK + '>' +
      '<span class="fl-head"><span>Vol. ' + pad(n + 1, 2) + ' · ' + esc(o.cat) + '</span>' + (o.live ? '<span class="live"><i></i>Live</span>' : '') + '</span>' +
      '<h3>' + esc(o.title) + '</h3><p>' + esc(o.desc) + '</p>' +
      (o.tags.length ? '<ul class="tags" aria-label="Tags">' + o.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      '<span class="fl-open">Open <span aria-hidden="true">↗</span></span></a></li>';
  }).join('');
  document.querySelectorAll('.fl').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--gx', (e.clientX - r.left) + 'px'); el.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    });
  });

  // power hour timeline
  var eps = gE.items, lastMonth = '';
  $('[data-ph-lede]').textContent = eps.length + ' episodes, from ' + eps[0].date + ' to ' + eps[eps.length - 1].date + '. Model launches, research, policy and money moves — one visual page each.';
  $('[data-episodes]').innerHTML = eps.map(function (o, n) {
    var parts = o.date.split(' '), month = parts[0] + ' ' + parts[parts.length - 1];
    var label = month !== lastMonth ? '<span class="ep-month" aria-hidden="true">' + esc(month) + '</span>' : '';
    lastMonth = month;
    var latest = n === eps.length - 1;
    return '<li class="ep' + (o.plain ? ' is-plain' : '') + (latest ? ' is-latest' : '') + '">' + label +
      '<a href="' + esc(o.url) + '"' + LINK + '><span class="ep-no">No. ' + pad(n + 1, 2) + '</span>' + (latest ? '<span class="ep-latest">Latest</span>' : '') +
      '<span class="ep-date">' + esc(o.date) + '</span><span class="ep-title">' + esc(o.plain ? 'Episode' : o.title) + '</span></a></li>';
  }).join('');
  var tls = $('[data-tl-scroll]');
  requestAnimationFrame(function () { tls.scrollLeft = tls.scrollWidth; });
  document.querySelectorAll('[data-tl]').forEach(function (b) {
    b.addEventListener('click', function () { tls.scrollBy({ left: +b.dataset.tl * tls.clientWidth * .8, behavior: reduced.matches ? 'auto' : 'smooth' }); });
  });

  // collections
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  $('[data-collections]').innerHTML = L.collections.map(function (col, ci) {
    var total = 0; col.parts.forEach(function (p) { total += p.items.length; });
    var gs = groups.filter(function (g) { return g.col === col; });
    var color = gs[0] ? gs[0].color : '#5a5248';
    var parts = col.parts.map(function (p, pi) {
      var g = gs[pi];
      var head = '<span class="part-t">' + esc(p.title) + '</span><span class="part-n">' + (p.items.length ? p.items.length + ' pages' : 'index page') + '</span>';
      if (!p.items.length) {
        return '<div class="part"><p class="part-entry" style="padding:.85rem 1rem .85rem 2.3rem;margin:0"><a href="' + esc(url(p.entry)) + '"' + LINK + '>' + esc(p.title) + ' — open the index <span aria-hidden="true">↗</span></a></p></div>';
      }
      return '<details class="part"' + (col.parts.length === 1 ? ' open' : '') + '><summary>' + head + '</summary>' +
        (p.entry ? '<p class="part-entry"><a href="' + esc(url(p.entry)) + '"' + LINK + '>Open the part index <span aria-hidden="true">↗</span></a></p>' : '') +
        '<ol class="items">' + g.items.map(function (o) {
          return '<li><a href="' + esc(o.url) + '"' + LINK + ' title="' + esc(o.call) + '"><span class="it-t">' + esc(o.title) + '</span><span class="it-d">' + esc(o.desc || '') + '</span></a></li>';
        }).join('') + '</ol></details>';
    }).join('');
    return '<article class="vol" id="vol-' + esc(col.id) + '" style="--c:' + color + '"><div class="vol-spine"><span class="vol-no">Volume ' + ROMAN[ci] + ' · ' + esc(col.cat) + '</span>' +
      '<h3>' + esc(col.title) + '</h3><p class="vol-desc">' + esc(col.desc) + '</p>' +
      '<p class="vol-n">' + total + ' pages in ' + col.parts.length + (col.parts.length === 1 ? ' part' : ' parts') + '</p>' +
      (col.entry ? '<a class="ink-link" href="' + esc(url(col.entry)) + '"' + LINK + '>Open the volume <span aria-hidden="true">↗</span></a>' : '') +
      '</div><div class="parts">' + parts + '</div></article>';
  }).join('');

  // singles, grouped into catalogue drawers
  var drawers = {};
  gS.items.forEach(function (o) { (drawers[o.cat] = drawers[o.cat] || []).push(o); });
  $('[data-singles]').innerHTML = Object.keys(drawers).sort(function (a, b) { return drawers[b].length - drawers[a].length; }).map(function (c) {
    return '<div class="drawer" style="--c:' + (CAT_COLOR[c] || '#5a5248') + '"><h3><i></i>' + esc(c) + ' <small>' + drawers[c].length + '</small></h3><ol>' +
      drawers[c].map(function (o) {
        return '<li><a class="card" href="' + esc(o.url) + '"' + LINK + '><span class="card-call">' + esc(o.call) + '</span>' + (o.feat ? '<span class="card-feat">featured</span>' : '') +
          '<span class="card-t">' + esc(o.title) + '</span><span class="card-d">' + esc(o.desc || '') + '</span></a></li>';
      }).join('') + '</ol></div>';
  }).join('');

  // repos
  $('[data-repos]').innerHTML = gR.items.map(function (o) {
    return '<li><a class="rp" href="' + esc(o.url) + '"' + LINK + '><span class="rp-path">' + esc(o.url.replace(/^https?:\/\//, '')) + '</span>' +
      '<span class="rp-t">' + esc(o.title) + '</span><span class="rp-d">' + esc(o.desc || '') + '</span><span class="rp-open">Read the code <span aria-hidden="true">↗</span></span></a></li>';
  }).join('');

  /* ------------------------------------------------------------ start */
  var q0 = new URL(location.href).searchParams.get('q');
  if (q0) { qEl.value = q0; state.q = q0.trim(); }
  run({ lamp: !!q0 });
})();
