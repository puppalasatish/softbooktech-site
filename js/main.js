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
  const text = el.textContent.replace(/\s+/g, ' ').trim();
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  let i = 0;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) if (!walker.currentNode.parentElement.closest('svg')) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    node.textContent.split(/(\s+)/).forEach((chunk) => {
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
    node.replaceWith(visual);
  });
  el.prepend(sr);
  el.style.setProperty('--d', `${delay}ms`);
  el.classList.add('is-split');
  return el;
}

const heroLines = $$('.hero-title [data-split]').map((el, i) => splitLetters(el, 120 + i * 300));
const closeLines = $$('.close-title [data-split]').map((el, i) => splitLetters(el, i * 380));

/* ------------------------------------------------------------- hero lamp */
const hero = $('[data-hero]');
const page = $('[data-page]');
const pageFront = $('.page-front');
const pageUnder = $('.page-under');
const heroStage = $('.hero-stage');
const scrollCue = $('.scroll-cue');
const inkCanvas = $('[data-ink]');
let lamp = null;
try {
  lamp = createLamp(inkCanvas, {
    reduced,
    onAvailability(available) {
      inkCanvas.classList.toggle('is-lost', !available);
      inkCanvas.classList.toggle('is-on', available);
    },
  });
} catch { /* Keep the CSS backdrop if WebGL initialization fails. */ }
inkCanvas.classList.toggle('is-on', !!lamp);

requestAnimationFrame(() => {
  setTimeout(() => {
    hero.classList.add('is-ready');
    heroLines.forEach((l) => l.classList.add('is-inked'));
  }, 60);
});

let heroVisible = false;
let turned = 0;
const syncLamp = () => {
  lamp?.setActive(heroVisible && turned < 90 / 178 && !document.hidden);
};
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; syncLamp(); }).observe(hero);
document.addEventListener('visibilitychange', syncLamp);

/* ------------------------------------------------- manifesto, word by word */
const manifesto = $('[data-manifesto]');
const manifestoPin = $('.manifesto-pin');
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
const labPin = $('[data-lab-pin]');
const labWindow = $('.lab-window');
const track = $('[data-track]');
const labBar = $('.lab-progress span');
const mast = $('.mast');
const desktopLab = matchMedia('(min-width: 861px)');
let labTravel = 0;
const layoutLab = () => {
  const canPin = !reduced && desktopLab.matches;
  lab.classList.toggle('is-pinned', canPin);
  labTravel = canPin && track.offsetHeight + 2 * (mast.offsetHeight + 12) <= labPin.clientHeight
    ? Math.max(0, track.scrollWidth - labWindow.clientWidth) : 0;
  lab.classList.toggle('is-pinned', labTravel > 0);
  lab.style.height = labTravel > 0 ? `${labPin.clientHeight + labTravel}px` : '';
  if (!labTravel) track.style.removeProperty('--lx');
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
$$('[data-count]').forEach((el) => { if (!reduced) el.textContent = '0'; countIO.observe(el); });

/* ---------------------------------------------------------- closing title */
const closeIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { closeLines.forEach((l) => l.classList.add('is-inked')); closeIO.disconnect(); } });
});
closeIO.observe($('.close-title'));

const pad = mountPad($('[data-pad]'), { reduced });

/* ------------------------------------------- co-pilot verdict (paper only) */
const verdict = $('[data-verdict]');
const vBadge = $('[data-v-badge]');
const vReason = $('[data-v-reason]');
const vCount = $('[data-v-count]');
const copilot = plates.copilot;
if (copilot) {
  copilot.onChange = (s, i, n) => {
    verdict.dataset.verdict = s.call;
    vBadge.textContent = s.call === 'veto' ? 'Veto' : 'Take';
    vReason.textContent = s.reason;
    vCount.textContent = `Setup ${i + 1} / ${n}`;
  };
  copilot.onChange(copilot.current(), copilot.index(), copilot.count);
  $('[data-v-next]').addEventListener('click', () => copilot.next(true));
}

/* --------------------------------------- composer: chips -> mailto + pad */
const EMAIL = 'admin@softbooktech.com';
const TOPICS = {
  hello: {
    subject: 'Hello from the next page',
    body: 'Hi Satish,\n\nI just found the Softbooktech notebook and wanted to say hello.\n\n',
    draft: ['Hi Satish,', 'just found the notebook —', 'wanted to say hello.'],
  },
  idea: {
    subject: 'A lab idea for Softbooktech',
    body: 'Hi Satish,\n\nHere is a small friction that deserves a page:\n\nWho has it:\nWhat a first prototype could do:\n\n',
    draft: ["Hi Satish,", "here's a small friction", 'that deserves a page...'],
  },
  agents: {
    subject: 'About the AI agents & co-pilots',
    body: 'Hi Satish,\n\nI am curious about the agent group and the intraday co-pilot (paper trading). A few questions:\n\n',
    draft: ['Hi Satish,', 'curious about the agents', '& the co-pilot. Notes?'],
  },
  collab: {
    subject: "Let's build something together",
    body: 'Hi Satish,\n\nShall we build a small prototype together? Here is the rough idea:\n\n',
    draft: ['Hi Satish,', 'shall we build a small', 'prototype together?'],
  },
};
const cta = $('[data-mailto]');
const chips = $$('[data-topic]');
const chooseTopic = (key, { write = true } = {}) => {
  const t = TOPICS[key];
  if (!t) return;
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.topic === key)));
  cta.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`;
  if (write) pad.write(t.draft);
};
chips.forEach((c) => c.addEventListener('click', () => chooseTopic(c.dataset.topic)));
$$('[data-topic-link]').forEach((a) => a.addEventListener('click', () => chooseTopic(a.dataset.topicLink)));

const copyBtn = $('[data-copy]');
const copyLabel = $('[data-copy-label]');
const copyStatus = $('[data-copy-status]');
let copyTimer = 0;
copyBtn.addEventListener('click', async () => {
  const text = copyBtn.dataset.copy;
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { ok = false; }
  copyLabel.textContent = ok ? 'Copied' : text;
  copyStatus.textContent = ok ? 'Email address copied to the clipboard.' : `Copy this address: ${text}`;
  copyBtn.classList.toggle('is-copied', ok);
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { copyLabel.textContent = 'Copy email'; copyBtn.classList.remove('is-copied'); }, ok ? 2400 : 6000);
});

/* ------------------------- keyboard: keep a focused plate in the viewport */
track.addEventListener('focusin', (e) => {
  if (labTravel <= 0) return;
  const card = e.target.closest('.plate, .lab-intro');
  if (!card) return;
  const target = e.target.getBoundingClientRect();
  if (target.left >= 6 && target.right <= labWindow.clientWidth - 6 && target.top >= mast.offsetHeight && target.bottom <= vh) return;
  const want = clamp(card.offsetLeft - labWindow.clientWidth * 0.3, 0, labTravel);
  window.scrollTo({ top: lab.offsetTop + want, behavior: 'instant' });
});

/* -------------------------------- one reading system: ribbon, rail, folio */
const ribbon = $('[data-ribbon]');
const folio = $('[data-folio]');
const chapters = ['prologue', 'chapter-1', 'lab', 'library', 'process', 'next-page'].map((id) => document.getElementById(id)).filter(Boolean);
const navLinks = $$('[data-nav]');
const railLinks = $$('[data-rail]');
const toned = $$('[data-tone]');
const root = document.documentElement;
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
    // page-turn realism: gutter shadow, cast edge, golden specular, parallax
    const ang = 178 * turn * Math.PI / 180;
    const front = clamp(turn / 0.5);
    heroStage.style.setProperty('--t', turn.toFixed(4));
    heroStage.style.setProperty('--edge', Math.max(0, Math.cos(ang)).toFixed(4));
    heroStage.style.setProperty('--gutter', Math.sin(Math.min(Math.PI, ang)).toFixed(4));
    heroStage.style.setProperty('--spec', Math.pow(Math.sin(front * Math.PI), 1.5).toFixed(4));
    heroStage.style.setProperty('--sx', (100 - front * 34).toFixed(2));
    page.style.visibility = turn > 0.995 ? 'hidden' : '';
    scrollCue.inert = turn > 0.5;
    syncLamp();
  }

  // 2 · words light up
  if (!reduced) {
    const mr = manifesto.getBoundingClientRect();
    const travel = mr.height - manifestoPin.clientHeight;
    const mp = travel > 1 ? clamp(-mr.top / travel) : 1;
    const lit = Math.round(smooth(0.02, 0.82, mp) * words.length);
    for (let i = 0; i < words.length; i++) words[i].classList.toggle('on', i < lit);
    marks.forEach((m) => m.el.classList.toggle('on', lit > m.at));
    notes.forEach((n) => n.el.classList.toggle('on', mp > n.at));
  }

  // 3 · the lab leafs sideways
  if (labTravel > 0) {
    const lr = lab.getBoundingClientRect();
    const lp = clamp(-lr.top / labTravel);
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
    const mark = (a, on) => {
      a.classList.toggle('is-current', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    };
    navLinks.forEach((a) => mark(a, +a.dataset.nav === cur));
    railLinks.forEach((a) => mark(a, +a.dataset.rail === cur));
  }

  // 6 · the rail takes the colour of the paper beneath it
  let tone = 'dark', mastTone = 'hero';
  const mastLine = mast.offsetHeight / 2;
  for (const s of toned) {
    const r = s.getBoundingClientRect();
    if (r.top <= vh * 0.5 && r.bottom > vh * 0.5) tone = s.dataset.tone;
    if (s !== hero && r.top <= mastLine && r.bottom > mastLine) mastTone = s.dataset.tone;
  }
  if (tone === 'dark' && cur === 0 && turned > 0.15) tone = 'light';
  if (root.dataset.tone !== tone) root.dataset.tone = tone;
  if (root.dataset.mast !== mastTone) root.dataset.mast = mastTone;

  // 7 · on small screens the masthead tucks away while reading down
  const dy = y - lastY;
  lastY = y;
  if (mobileMast.matches) {
    let tuck = mast.classList.contains('is-tucked');
    if (y < 80 || dy < -6) tuck = false;
    else if (dy > 6 && !mast.contains(document.activeElement)) tuck = true;
    mast.classList.toggle('is-tucked', tuck);
  } else mast.classList.remove('is-tucked');
}
let lastY = window.scrollY;
const mobileMast = matchMedia('(max-width: 860px)');
mast.addEventListener('focusin', () => mast.classList.remove('is-tucked'));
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
const initialHash = location.hash;
window.addEventListener('load', () => {
  layoutLab();
  layoutVine();
  plates.resize();
  pad.resize();
  if (initialHash && initialHash === location.hash && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    document.getElementById(initialHash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }
  update();
});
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
  dot.className = 'cursor cursor-dot is-hidden';
  const ring = document.createElement('div');
  ring.className = 'cursor cursor-ring is-hidden';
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
  const classify = (t) => {
    if (!t || !t.closest) { ring.classList.remove('is-link'); return; }
    ring.classList.toggle('is-link', !!t.closest('a, button, .rule, .chip'));
    ring.classList.toggle('is-lamp', !!(t.closest('.page-front') || t.closest('.pad')) && !t.closest('a'));
  };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    dot.classList.remove('is-hidden'); ring.classList.remove('is-hidden');
    classify(e.target);
    if (!raf) raf = requestAnimationFrame(move);
  }, { passive: true });
  // content moves under a still pointer while scrolling: look again
  let scrollPeek = 0;
  window.addEventListener('scroll', () => {
    if (scrollPeek || mx < 0) return;
    scrollPeek = requestAnimationFrame(() => { scrollPeek = 0; classify(document.elementFromPoint(mx, my)); });
  }, { passive: true });
  document.addEventListener('pointerleave', () => { dot.classList.add('is-hidden'); ring.classList.add('is-hidden'); });
}

reducedQuery.addEventListener?.('change', () => location.reload());
