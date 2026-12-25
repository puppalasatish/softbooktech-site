import { initLuminousFolio } from "./shader.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* --------------------------------------------------------------------------
   1. Luminous Folio Hero Shader
   -------------------------------------------------------------------------- */
const folioCanvas = document.getElementById("folio-canvas");
const folio = initLuminousFolio(folioCanvas);

/* --------------------------------------------------------------------------
   2. Midnight Ink / Daylight Vellum Theme Toggle
   -------------------------------------------------------------------------- */
const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(mode) {
  const isVellum = mode === "vellum";
  document.documentElement.dataset.theme = mode;
  if (themeLabel) themeLabel.textContent = isVellum ? "Vellum" : "Ink";
  if (themeToggle) themeToggle.setAttribute("aria-pressed", String(isVellum));
  if (themeMeta) themeMeta.setAttribute("content", isVellum ? "#F5EFE4" : "#0B0A09");
  folio.setTheme(isVellum);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "vellum" ? "ink" : "vellum";
    applyTheme(next);
  });
}

/* --------------------------------------------------------------------------
   3. Masthead Scroll State & Book Spine Progress
   -------------------------------------------------------------------------- */
const masthead = document.getElementById("masthead");
const spineFill = document.getElementById("spine-fill");
const spineFolio = document.getElementById("spine-folio");
const spineLinks = [...document.querySelectorAll(".spine-nav a")];
const chapters = spineLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

/* --------------------------------------------------------------------------
   4. Scroll-Driven Ink Reveal Manifesto
   -------------------------------------------------------------------------- */
const manifestoEl = document.getElementById("manifesto-text");
let manifestoWords = [];

if (manifestoEl) {
  const raw = manifestoEl.textContent.trim();
  const parts = raw.split(/\s+/);
  manifestoEl.textContent = "";
  const frag = document.createDocumentFragment();
  parts.forEach((word, i) => {
    const span = document.createElement("span");
    span.className = reducedMotion ? "manifesto-word is-lit" : "manifesto-word";
    span.textContent = word;
    frag.appendChild(span);
    if (i < parts.length - 1) frag.appendChild(document.createTextNode(" "));
    manifestoWords.push(span);
  });
  manifestoEl.appendChild(frag);
}

function updateScrollUI() {
  const y = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.max(0.05, Math.min(1, y / maxScroll));

  if (masthead) masthead.classList.toggle("is-scrolled", y > 28);
  if (spineFill) spineFill.style.transform = `scaleY(${progress.toFixed(4)})`;

  // Active chapter
  const readingLine = window.innerHeight * 0.42;
  let activeIdx = 0;
  chapters.forEach((sec, idx) => {
    if (sec.getBoundingClientRect().top <= readingLine) activeIdx = idx;
  });
  spineLinks.forEach((link, idx) => {
    if (idx === activeIdx) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  if (spineFolio) {
    spineFolio.textContent = `P. 0${activeIdx + 1}`;
  }

  // Ink Reveal Manifesto word lighting
  if (!reducedMotion && manifestoEl && manifestoWords.length) {
    const rect = manifestoEl.getBoundingClientRect();
    const start = window.innerHeight * 0.88;
    const end = window.innerHeight * 0.24;
    const ratio = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));
    const litCount = Math.round(ratio * manifestoWords.length);
    manifestoWords.forEach((word, idx) => {
      word.classList.toggle("is-lit", idx < litCount);
    });
  }
}

let scrollFrame = 0;
function onScroll() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    updateScrollUI();
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll, { passive: true });
updateScrollUI();

/* --------------------------------------------------------------------------
   5. Scroll-Reveal Cards (IntersectionObserver)
   -------------------------------------------------------------------------- */
const revealEls = [...document.querySelectorAll("[data-reveal]")];
if (reducedMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-revealed"));
} else {
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  revealEls.forEach((el) => revealObs.observe(el));
}

/* --------------------------------------------------------------------------
   6. Interactive Intraday Co-pilot Candlestick Specimen
   -------------------------------------------------------------------------- */
const candlesLayer = document.getElementById("candles-layer");
const candleFocus = document.getElementById("candle-focus");
const verdictStrip = document.getElementById("verdict-strip");
const verdictBadge = document.getElementById("verdict-badge");
const verdictNote = document.getElementById("verdict-note");
const chartSymbol = document.getElementById("chart-symbol");
const demoButtons = [...document.querySelectorAll(".demo-btn")];

const CHART_SCENARIOS = {
  veto: {
    symbol: "NSE · 5M EXTENDED CHASE (PAPER)",
    badge: "VETO",
    note: "Extended 2.4× above VWAP with upper wick rejection — skip chase.",
    focus: { cx: 312, cy: 33 },
    // [x, high, low, open, close]
    candles: [
      [32, 110, 128, 122, 116],
      [60, 102, 122, 116, 108],
      [88, 96, 114, 108, 100],
      [116, 94, 112, 101, 106],
      [144, 84, 106, 105, 90],
      [172, 74, 94, 90, 80],
      [200, 68, 86, 80, 74],
      [228, 56, 78, 74, 62],
      [256, 44, 66, 62, 49],
      [284, 30, 54, 49, 36],
      [312, 16, 48, 36, 42], // Exhaustion upper wick red candle
    ],
  },
  approve: {
    symbol: "NSE · 5M ORB PULLBACK (PAPER)",
    badge: "APPROVE",
    note: "Clean VWAP retest + tight consolidation breakout on 1.9× volume.",
    focus: { cx: 312, cy: 48 },
    candles: [
      [32, 114, 130, 126, 118],
      [60, 104, 120, 118, 108],
      [88, 92, 112, 108, 96],
      [116, 88, 104, 96, 99],
      [144, 84, 102, 99, 92],
      [172, 80, 96, 92, 86],
      [200, 76, 92, 86, 82],
      [228, 72, 86, 82, 77],
      [256, 68, 82, 77, 72],
      [284, 58, 75, 72, 62],
      [312, 34, 64, 62, 40], // Clean strong green breakout
    ],
  },
};

function renderCandles(mode) {
  const data = CHART_SCENARIOS[mode];
  if (!data || !candlesLayer) return;

  const svgNS = "http://www.w3.org/2000/svg";
  candlesLayer.textContent = "";

  data.candles.forEach(([x, high, low, open, close]) => {
    const bullish = close < open; // SVG y grows downward
    const color = bullish ? "var(--sage)" : "var(--veto)";
    const top = Math.min(open, close);
    const bodyH = Math.max(3, Math.abs(close - open));

    const wick = document.createElementNS(svgNS, "line");
    wick.setAttribute("x1", String(x));
    wick.setAttribute("x2", String(x));
    wick.setAttribute("y1", String(high));
    wick.setAttribute("y2", String(low));
    wick.setAttribute("stroke", color);
    wick.setAttribute("stroke-width", "1.6");
    wick.setAttribute("stroke-linecap", "round");
    candlesLayer.appendChild(wick);

    const body = document.createElementNS(svgNS, "rect");
    body.setAttribute("x", String(x - 6));
    body.setAttribute("y", String(top));
    body.setAttribute("width", "12");
    body.setAttribute("height", String(bodyH));
    body.setAttribute("rx", "2");
    body.setAttribute("fill", color);
    candlesLayer.appendChild(body);
  });

  if (candleFocus) {
    candleFocus.setAttribute("cx", String(data.focus.cx));
    candleFocus.setAttribute("cy", String(data.focus.cy));
    candleFocus.setAttribute("stroke", mode === "veto" ? "var(--veto)" : "var(--sage)");
  }
  if (verdictStrip) verdictStrip.dataset.state = mode;
  if (verdictBadge) verdictBadge.textContent = data.badge;
  if (verdictNote) verdictNote.textContent = data.note;
  if (chartSymbol) chartSymbol.textContent = data.symbol;

  demoButtons.forEach((btn) => {
    const active = btn.dataset.verdict === mode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

demoButtons.forEach((btn) => {
  btn.addEventListener("click", () => renderCandles(btn.dataset.verdict));
});
renderCandles("veto");

/* --------------------------------------------------------------------------
   7. Interactive 4-Stage Process / Idea Press
   -------------------------------------------------------------------------- */
const processSteps = [...document.querySelectorAll(".process-step")];
const pressLayers = [...document.querySelectorAll(".press-layer")];
const pressCode = document.getElementById("press-code");
const pressLabel = document.getElementById("press-label");
const pressCaption = document.getElementById("press-caption");

const STAGE_META = [
  { code: "STAGE 01 / 04", label: "MARGIN NOTE", caption: "Every durable tool begins as a single sharp observation." },
  { code: "STAGE 02 / 04", label: "WORKING SKETCH", caption: "A 48-hour runnable prototype beats a 40-slide deck." },
  { code: "STAGE 03 / 04", label: "HONEST SCORECARD", caption: "Real data and clear vetoes keep experiments grounded." },
  { code: "STAGE 04 / 04", label: "BOUND EDITION", caption: "Keep what earns its keep; leave the next page open." },
];

function setProcessStep(idx) {
  processSteps.forEach((step, i) => {
    const active = i === idx;
    step.classList.toggle("is-active", active);
    const btn = step.querySelector(".step-trigger");
    if (btn) btn.setAttribute("aria-expanded", String(active));
  });
  pressLayers.forEach((layer, i) => {
    layer.classList.toggle("is-active", i === idx);
  });
  const meta = STAGE_META[idx];
  if (meta) {
    if (pressCode) pressCode.textContent = meta.code;
    if (pressLabel) pressLabel.textContent = meta.label;
    if (pressCaption) pressCaption.textContent = meta.caption;
  }
}

processSteps.forEach((step, idx) => {
  const btn = step.querySelector(".step-trigger");
  if (btn) {
    btn.addEventListener("click", () => setProcessStep(idx));
  }
});
setProcessStep(0);

/* --------------------------------------------------------------------------
   8. Topic-Aware Email Composer & Copy Email
   -------------------------------------------------------------------------- */
const topicChips = [...document.querySelectorAll(".topic-chip")];
const mailtoCta = document.getElementById("mailto-cta");
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyEmailLabel = document.getElementById("copy-email-label");
const pitchSparkBtn = document.getElementById("pitch-spark-btn");

function selectTopic(chip) {
  topicChips.forEach((c) => c.classList.toggle("is-selected", c === chip));
  if (mailtoCta && chip) {
    const subject = encodeURIComponent(chip.dataset.subject || "Hello from Softbooktech");
    const body = chip.dataset.body || "";
    mailtoCta.href = `mailto:admin@softbooktech.com?subject=${subject}&body=${body}`;
  }
}

topicChips.forEach((chip) => {
  chip.addEventListener("click", () => selectTopic(chip));
});

if (pitchSparkBtn && topicChips[1]) {
  pitchSparkBtn.addEventListener("click", () => {
    selectTopic(topicChips[1]);
  });
}

if (copyEmailBtn && copyEmailLabel) {
  let resetTimer = 0;
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "admin@softbooktech.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailLabel.textContent = "Copied admin@softbooktech.com ✓";
    } catch {
      copyEmailLabel.textContent = email;
    }
    clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      copyEmailLabel.textContent = "Copy email";
    }, 2400);
  });
}

/* --------------------------------------------------------------------------
   9. Spotlight Cards, Magnetic CTAs & Cursor Halo (fine pointer + motion ok)
   -------------------------------------------------------------------------- */
const spotlightCards = [...document.querySelectorAll(".spotlight-card")];
spotlightCards.forEach((card) => {
  card.addEventListener(
    "pointermove",
    (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    },
    { passive: true }
  );
});

if (finePointer && !reducedMotion) {
  const halo = document.querySelector(".cursor-halo");
  let hx = -100, hy = -100, tx = -100, ty = -100;
  let haloRaf = 0;

  function animateHalo() {
    hx += (tx - hx) * 0.2;
    hy += (ty - hy) * 0.2;
    if (halo) halo.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
    if (Math.abs(tx - hx) > 0.2 || Math.abs(ty - hy) > 0.2) {
      haloRaf = requestAnimationFrame(animateHalo);
    } else {
      haloRaf = 0;
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (halo && !halo.classList.contains("is-visible")) {
        hx = tx;
        hy = ty;
        halo.classList.add("is-visible");
      }
      if (!haloRaf) haloRaf = requestAnimationFrame(animateHalo);
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    if (halo) halo.classList.remove("is-visible");
  });

  const interactiveSelector = "a, button";
  document.addEventListener(
    "pointerover",
    (e) => {
      if (halo && e.target.closest(interactiveSelector)) {
        halo.classList.add("is-hovering");
      }
    },
    { passive: true }
  );
  document.addEventListener(
    "pointerout",
    (e) => {
      if (halo && e.target.closest(interactiveSelector)) {
        halo.classList.remove("is-hovering");
      }
    },
    { passive: true }
  );

  // Subtle magnetic pull on primary buttons
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}
