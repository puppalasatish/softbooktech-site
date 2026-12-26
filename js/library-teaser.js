/* The Library — home-page interlude (Claude concept). Needs window.SB_LIBRARY. */
(function () {
  'use strict';
  var root = document.querySelector('[data-lib-teaser]');
  var L = window.SB_LIBRARY;
  if (!root || !L) return;

  var BASE = root.getAttribute('data-base') || './';
  var LIB = root.getAttribute('data-library') || './library/';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var q = function (s) { return root.querySelector(s); };
  var url = function (u) { return /^https?:\/\//i.test(u) ? u : BASE + u; };
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* links to the full library */
  q('[data-lt-form]').setAttribute('action', LIB);
  q('[data-lt-enter]').setAttribute('href', LIB);

  /* "/" jumps to the search box, Esc clears it (never while typing elsewhere) */
  var ltQ = q('#lt-q');
  document.addEventListener('keydown', function (e) {
    if (!ltQ || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable);
    if (e.key === 'Escape') {
      if (t === ltQ || (!typing && ltQ.value)) { e.preventDefault(); ltQ.value = ''; if (t === ltQ) ltQ.blur(); }
      return;
    }
    if (e.key !== '/' || typing) return;
    e.preventDefault();
    ltQ.focus({ preventScroll: true });
    ltQ.select();
    ltQ.scrollIntoView({ block: 'center', behavior: reduced.matches ? 'auto' : 'smooth' });
  });

  /* count line straight from the data */
  var st = L.stats || {}, fmt = function (n) { return Number(n).toLocaleString('en-US'); };
  if (st.published) q('[data-lt-count]').innerHTML = '<b>' + fmt(st.published) + '</b> creations + <b>' + L.repos.length + '</b> repos, triaged from <b>' + fmt(st.scanned) + '</b> files by <b>' + fmt(st.reviewed_by_agents) + '</b> AI agents.';

  /* flagship shortcuts */
  var SHORT_FLAG = {
    'ai-power-hour': 'AI Power Hour',
    'nutriverse': 'NutriVerse',
    'portfolio': 'Portfolio',
    'copilot-guide': 'Copilot Visual Guide',
    'copilot-reference': 'Copilot Reference'
  };
  q('[data-lt-flags]').innerHTML = L.flagships.map(function (f) {
    var t = SHORT_FLAG[f.id] || f.title.split(/\s+[—–-]\s+/)[0];
    return '<li><a href="' + esc(url(f.url)) + '" target="_blank" rel="noopener" title="' + esc(f.title) + '">' + esc(t) + '</a></li>';
  }).join('');

  /* every creation becomes a tiny spine; decorative, so it waits for an idle moment */
  function buildShelf() {
    var books = [], shelves = [];
    function shelf(name, color, list) { shelves.push({ name: name, color: color, list: list }); }
    shelf('Flagships', '#3d1a14', L.flagships.map(function (f) { return { t: f.title, u: f.url, w: 14 }; }));
    shelf('AI Power Hour', '#d4c6a8', L.episodes.map(function (e) { return { t: e.title && e.title !== 'Episode' ? e.title : 'AI Power Hour — ' + e.date, u: e.url, w: 5 }; }));
    var colColors = ['#26337f', '#1f5a3f', '#6e2a1e', '#3f3560'];
    L.collections.forEach(function (c, i) {
      var all = [];
      c.parts.forEach(function (p) { p.items.forEach(function (it) { all.push({ t: it.title, u: it.url, w: 0 }); }); });
      shelf(c.title, colColors[i % colColors.length], all);
    });
    shelf('Single pages', '#2b4f7a', L.singles.map(function (s) { return { t: s.title, u: s.url, w: 0 }; }));
    shelf('Open source', '#4a443c', L.repos.map(function (r) { return { t: r.title, u: r.url, w: 10 }; }));

    var html = '';
    shelves.forEach(function (s, si) {
      if (si) html += '<span class="lt-gap"></span>';
      s.list.forEach(function (b) {
        var h = hash(b.u + b.t);
        var w = b.w || (6 + Math.round(h * 4));
        var lum = (h - .5) * .5;
        b.shelf = s.name; b.el = null; b.i = books.length;
        books.push(b);
        html += '<span class="lt-sp" style="--w:' + w + 'px;--h:' + (.66 + h * .3).toFixed(3) + ';--c:' + s.color + ';filter:brightness(' + (1 + lum).toFixed(2) + ')"><i></i></span>';
      });
    });
    var shelvesEl = q('[data-lt-shelves]');
    shelvesEl.innerHTML = html;
    var els = shelvesEl.querySelectorAll('.lt-sp');
    books.forEach(function (b, i) { b.el = els[i]; });

    /* the lamp */
    var box = q('[data-lt-box]'), dark = q('[data-lt-dark]');
    var W = 0, H = 0, cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0 }, raf = 0, visible = false, hover = false;
    function size() {
      W = box.clientWidth; H = box.clientHeight;
      box.style.setProperty('--lr', Math.max(90, Math.min(170, W * .24)) + 'px');
      if (!cur.x) { cur.x = tgt.x = W / 2; cur.y = tgt.y = H / 2; place(); }
    }
    function place() { dark.style.transform = 'translate3d(' + cur.x.toFixed(1) + 'px,' + cur.y.toFixed(1) + 'px,0)'; }
    function frame() {
      raf = 0;
      if (!visible || document.hidden) return;
      var k = reduced.matches ? 1 : .1;
      cur.x += (tgt.x - cur.x) * k; cur.y += (tgt.y - cur.y) * k;
      place();
      if (Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) > .5) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }
    function lampTo(el) {
      var r = box.getBoundingClientRect(), s = el.getBoundingClientRect();
      tgt.x = s.left - r.left + s.width / 2; tgt.y = s.top - r.top + s.height / 2; kick();
    }

    /* tonight's pick */
    var pickEl = q('[data-lt-pick]'), shelfEl = q('[data-lt-shelf]'), cur_i = -1, timer = 0;
    function pick(i, fromLamp) {
      if (i === cur_i) return;
      if (cur_i > -1) books[cur_i].el.classList.remove('is-pick');
      cur_i = i;
      var b = books[i];
      b.el.classList.add('is-pick');
      pickEl.classList.add('is-swap');
      setTimeout(function () {
        pickEl.textContent = b.t; pickEl.href = url(b.u);
        pickEl.target = '_blank'; pickEl.rel = 'noopener';
        shelfEl.textContent = 'from ' + b.shelf;
        pickEl.classList.remove('is-swap');
      }, reduced.matches ? 0 : 160);
      if (!fromLamp) lampTo(b.el);
    }
    function randomPick() { var i; do { i = Math.floor(Math.random() * books.length); } while (i === cur_i && books.length > 1); pick(i); }
    function schedule() {
      clearInterval(timer); timer = 0;
      if (visible && !hover && !reduced.matches && !document.hidden) timer = setInterval(randomPick, 4200);
    }

    function aim(e) {
      var r = box.getBoundingClientRect();
      tgt.x = e.clientX - r.left; tgt.y = e.clientY - r.top; kick();
      var sp = document.elementFromPoint(e.clientX, e.clientY);
      sp = sp && sp.closest && sp.closest('.lt-sp');
      if (sp) for (var i = 0; i < books.length; i++) if (books[i].el === sp) { pick(i, true); break; }
    }
    box.addEventListener('pointermove', aim);
    box.addEventListener('pointerdown', aim);
    box.addEventListener('pointerenter', function () { hover = true; schedule(); });
    box.addEventListener('pointerleave', function () { hover = false; schedule(); });
    q('[data-lt-again]').addEventListener('click', randomPick);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; kick(); schedule(); }, { threshold: .15 }).observe(box);
    } else { visible = true; }
    document.addEventListener('visibilitychange', schedule);
    if (window.ResizeObserver) new ResizeObserver(function () { size(); if (cur_i > -1) lampTo(books[cur_i].el); }).observe(box);
    size();

    /* open on a deterministic flagship-adjacent pick so the first paint is meaningful */
    var start = 0;
    for (var j = 0; j < books.length; j++) if (/system design: url/i.test(books[j].t)) { start = j; break; }
    pick(start);
  }
  if (window.requestIdleCallback) requestIdleCallback(buildShelf, { timeout: 1500 });
  else setTimeout(buildShelf, 200);
})();
