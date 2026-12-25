import { createLamp } from './lamp.js';
import { mountPlates } from './plates.js';
import { mountPad } from './pad.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = reducedQuery.matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ----------------------------------------------------- split into letters */
function splitLetters(el, delay = 0) {
  const text = el.textContent;
  const target = el.querySelector('em') || el;
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  let i = 0;
  target.textContent.split(/(\s+)/).forEach((chunk) => {
    if (!chunk) return;
    if (/^\s+$/.test(chunk)) { visual.append(' '); return; }
    const word = document.createElement('span');
    word.style.display = 'inline-block';
    word.style.whiteSpace = 'nowrap';
    [...chunk].forEach((c) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c;
      s.style.setProperty('--i', i++);
      word.append(s);
    });
    visual.append(word);
  });
  target.textContent = '';
  target.append(visual);
  el.prepend(sr);
  el.style.setProperty('--d', `${delay}ms`);
  el.classList.add('is-split');
  return el;
}

const heroLines = $$('.hero-title [data-split]').map((el, i) => splitLetters(el, 350 + i * 420));
const closeLines = $$('.close-title [data-split]').map((el, i) => splitLetters(el, i * 380));

/* ------------------------------------------------------------- hero lamp */
const hero = $('[data-hero]');
const page = $('[data-page]');
const pageFront = $('.page-front');
const pageUnder = $('.page-under');
const inkCanvas = $('[data-ink]');
let lamp = null;
try { lamp = createLamp(inkCanvas, { reduced }); } catch (e) { lamp = null; }
if (lamp) {
  inkCanvas.classList.add('is-on');
  lamp.renderOnce();
}

requestAnimationFrame(() => {
  setTimeout(() => {
    hero.classList.add('is-ready');
    heroLines.forEach((l) => l.classList.add('is-inked'));
  }, 120);
});

let heroVisible = true;
let turned = 0;
const syncLamp = () => {
  if (!lamp || reduced) return;
  if (heroVisible && turned < 0.985 && !document.hidden) lamp.play();
  else lamp.pause();
};
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; syncLamp(); }).observe(hero);
document.addEventListener('visibilitychange', syncLamp);

/* ------------------------------------------------- manifesto, word by word */
const manifesto = $('[data-manifesto]');
const wordsHost = $('[data-words]');
const words = [];
const marks = [];
(function splitWords(node) {
  [...node.childNodes].forEach((child) => {
    if (child.nodeType === 3) {
      const frag = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach((chunk) => {
        if (!chunk) return;
        if (/^\s+$/.test(chunk)) { frag.append(' '); return; }
        const s = document.createElement('span');
        s.className = 'w';
        s.textContent = chunk;
        words.push(s);
        frag.append(s);
      });
      child.replaceWith(frag);
    } else if (child.nodeType === 1) {
      splitWords(child);
      if (child.tagName === 'MARK') marks.push({ el: child, at: words.length - 1 });
    }
  });
})(wordsHost);
const notes = $$('.note').map((el) => ({ el, at: parseFloat(el.dataset.at) }));

/* --------------------------------------------------------------- the lab */
const lab = $('[data-lab]');
const track = $('[data-track]');
const labBar = $('[data-lab-bar]');
const desktopLab = matchMedia('(min-width: 861px)');
let labTravel = 0;
const layoutLab = () => {
  if (reduced || !desktopLab.matches) { lab.style.height = ''; labTravel = 0; track.style.setProperty('--lx', 0); return; }
  labTravel = Math.max(0, track.scrollWidth - window.innerWidth);
  lab.style.height = `${window.innerHeight + labTravel}px`;
};

const plates = mountPlates($$('[data-art]'), { reduced });

/* ------------------------------------------------------------ plate tilt */
if (finePointer && !reduced) {
  $$('[data-tilt]').forEach((card) => {
    const inner = card.firstElementChild;
    card.addEventListener('pointermove', (e) => {
      const r = inner.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      inner.style.setProperty('--rx', ((x - 0.5) * 9).toFixed(2));
      inner.style.setProperty('--ry', ((0.5 - y) * 7).toFixed(2));
      inner.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      inner.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => { inner.style.setProperty('--rx', 0); inner.style.setProperty('--ry', 0); });
  });
}

/* ---------------------------------------------------------- process vine */
const stagesWrap = $('.stages-wrap');
const vineSvg = $('.vine');
const vine = $('[data-vine]');
const vineGhost = $('[data-vine-ghost]');
let vineLen = 0;
const layoutVine = () => {
  const w = stagesWrap.clientWidth, h = stagesWrap.clientHeight;
  vineSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const narrow = !desktopLab.matches;
  const cx = narrow ? 17 : w / 2;
  const amp = narrow ? 14 : Math.min(160, w * 0.12);
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const nodes = $$('[data-stage-item]').map((li) => li.offsetTop + (narrow ? 1.6 : 2.6) * rem + 7);
  const ys = [...nodes, h];
  let d = `M${cx} ${nodes[0] - 110} L${cx} ${nodes[0]}`;
  for (let i = 1; i < ys.length; i++) {
    const a = ys[i - 1], b = ys[i], m = (b - a) / 2, s = i % 2 ? 1 : -1;
    d += ` C${cx + amp * s} ${a + m * 0.6}, ${cx + amp * s} ${b - m * 0.6}, ${cx} ${b}`;
  }
  vine.setAttribute('d', d);
  vineGhost.setAttribute('d', d);
  vineLen = vine.getTotalLength();
  vine.style.strokeDasharray = `${vineLen} ${vineLen}`;
  vine.style.strokeDashoffset = reduced ? 0 : vineLen;
};
layoutVine();
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } });
}, { rootMargin: '0px 0px -22% 0px' });
$$('[data-stage-item]').forEach((el) => revealIO.observe(el));

const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const end = +e.target.dataset.count;
    if (reduced || end === 0) { e.target.textContent = end; return; }
    const t0 = performance.now();
    const tick = (now) => {
      const p = clamp((now - t0) / 1400);
      e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach((el) => countIO.observe(el));

/* ---------------------------------------------------------- closing title */
const closeIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { closeLines.forEach((l) => l.classList.add('is-inked')); closeIO.disconnect(); } });
}, { threshold: 0.4 });
closeIO.observe($('.close-title'));

const pad = mountPad($('[data-pad]'), { reduced });

/* ---------------------------------------------------- ribbon, folio, nav */
const ribbon = $('[data-ribbon]');
const folio = $('[data-folio]');
const chapters = ['prologue', 'chapter-1', 'lab', 'process', 'next-page'].map((id) => document.getElementById(id));
const navLinks = $$('[data-nav]');
let currentPage = -1;

/* ----------------------------------------------------------- scroll frame */
let vh = window.innerHeight;
let ticking = false;
function update() {
  ticking = false;
  const y = window.scrollY;
  const docH = document.documentElement.scrollHeight;

  // 1 · the page turns
  const hr = hero.getBoundingClientRect();
  const hs = clamp(-hr.top / Math.max(1, hr.height - vh));
  const turn = reduced ? 0 : smooth(0.04, 0.98, hs);
  if (turn !== turned) {
    turned = turn;
    page.style.setProperty('--ang', (-178 * turn).toFixed(2));
    pageFront.style.setProperty('--turn', clamp(turn * 1.6).toFixed(3));
    pageUnder.style.setProperty('--shadow', (1 - turn).toFixed(3));
    page.style.visibility = turn > 0.995 ? 'hidden' : '';
    syncLamp();
  }

  // 2 · words light up
  if (!reduced) {
    const mr = manifesto.getBoundingClientRect();
    const mp = clamp(-mr.top / Math.max(1, mr.height - vh));
    const lit = Math.round(smooth(0.02, 0.82, mp) * words.length);
    for (let i = 0; i < words.length; i++) words[i].classList.toggle('on', i < lit);
    marks.forEach((m) => m.el.classList.toggle('on', lit > m.at));
    notes.forEach((n) => n.el.classList.toggle('on', mp > n.at));
  }

  // 3 · the lab leafs sideways
  if (labTravel > 0) {
    const lr = lab.getBoundingClientRect();
    const lp = clamp(-lr.top / Math.max(1, lr.height - vh));
    track.style.setProperty('--lx', (lp * labTravel).toFixed(1));
    labBar.parentElement.style.setProperty('--lp', lp.toFixed(4));
  }

  // 4 · the vine grows
  if (!reduced) {
    const sr = stagesWrap.getBoundingClientRect();
    vine.style.strokeDashoffset = (vineLen * (1 - clamp((vh * 0.62 - sr.top) / sr.height))).toFixed(1);
  }

  // 5 · bookmark + folio
  ribbon.style.setProperty('--p', clamp(y / Math.max(1, docH - vh)).toFixed(4));
  let cur = 0;
  chapters.forEach((c, i) => { if (c.getBoundingClientRect().top <= vh * 0.5) cur = i; });
  if (cur !== currentPage) {
    currentPage = cur;
    folio.textContent = String(cur + 1).padStart(2, '0');
    navLinks.forEach((a) => {
      const on = +a.dataset.nav === cur;
      a.classList.toggle('is-current', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
}
const requestUpdate = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
window.addEventListener('scroll', requestUpdate, { passive: true });

let resizeTimer = 0;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    vh = window.innerHeight;
    layoutLab();
    layoutVine();
    lamp && lamp.resize();
    plates.resize();
    pad.resize();
    requestUpdate();
  }, 120);
});

layoutLab();
update();
window.addEventListener('load', () => { layoutLab(); layoutVine(); plates.resize(); pad.resize(); update(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { layoutLab(); layoutVine(); update(); });

/* ------------------------------------------------------------ magnetic CTA */
if (finePointer && !reduced) {
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px`);
      el.style.setProperty('--my', `${((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1)}px`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
  });
}

/* ----------------------------------------------------------------- cursor */
if (finePointer && !reduced) {
  const dot = document.createElement('div');
  dot.className = 'cursor cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor cursor-ring';
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(dot, ring);
  let mx = -100, my = -100, rx = -100, ry = -100, raf = 0;
  const move = () => {
    raf = 0;
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    if (Math.abs(mx - rx) + Math.abs(my - ry) > 0.3) raf = requestAnimationFrame(move);
  };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    dot.classList.remove('is-hidden'); ring.classList.remove('is-hidden');
    const t = e.target;
    ring.classList.toggle('is-link', !!(t.closest && t.closest('a, button, .rule')));
    ring.classList.toggle('is-lamp', !!(t.closest && (t.closest('.page-front') || t.closest('.pad'))) && !t.closest('a'));
    if (!raf) raf = requestAnimationFrame(move);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { dot.classList.add('is-hidden'); ring.classList.add('is-hidden'); });
}

reducedQuery.addEventListener?.('change', () => location.reload());
