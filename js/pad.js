// The blank page: whatever you draw is written in fountain-pen ink and
// slowly dries away. When nobody writes, the page writes to you by itself.

const HAND = '"Ink Free", "Segoe Print", "Bradley Hand", Noteworthy, cursive';
const DEFAULT_LINES = ['Dear next idea,', 'I’m listening. Start small —', 'the page will keep up.   — S.'];

export function mountPad(figure, { reduced = false } = {}) {
  const canvas = figure.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    figure.classList.add('is-static');
    return { write() {}, resize() {} };
  }
  let W = 0, H = 0, dpr = 1;
  const size = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };
  size();

  let LINES = DEFAULT_LINES;
  let prev = null, lastW = 3, raf = 0, timer = 0, idleSince = performance.now(), drawn = false, visible = false;
  const INK = 'rgba(34, 40, 110, 0.92)';

  /* ---- freehand ink ---- */
  const seg = (a, b, speed) => {
    const target = Math.max(1.2, Math.min(5, 5.5 - speed * 2.4)) * Math.min(1.2, Math.max(0.8, W / 900));
    const w = lastW + (target - lastW) * 0.3;
    ctx.strokeStyle = INK;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(a.mx, a.my);
    ctx.quadraticCurveTo(a.x, a.y, b.mx, b.my);
    ctx.stroke();
    lastW = w;
  };
  const addPoint = (x, y, t) => {
    const p = { x, y, t, mx: x, my: y };
    if (prev) {
      p.mx = (prev.x + x) / 2; p.my = (prev.y + y) / 2;
      seg(prev, p, Math.hypot(x - prev.x, y - prev.y) / Math.max(1, t - prev.t));
    }
    prev = p;
    idleSince = performance.now();
    sync();
  };
  const local = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const claim = () => {
    if (drawn) return;
    drawn = true; auto = null;
    figure.classList.add('is-used');
  };
  let down = false;
  figure.addEventListener('pointerdown', (e) => {
    down = true; prev = null; lastW = 3;
    claim();
    const [x, y] = local(e); addPoint(x, y, e.timeStamp);
  });
  figure.addEventListener('pointermove', (e) => {
    // mouse writes by hovering; touch and pen write while pressed
    if (e.pointerType === 'mouse' || down) {
      claim();
      const [x, y] = local(e);
      addPoint(x, y, e.timeStamp);
    }
  });
  const end = () => { down = false; prev = null; };
  figure.addEventListener('pointerup', end);
  figure.addEventListener('pointercancel', end);
  figure.addEventListener('pointerleave', end);

  /* ---- the page writes by itself: handwriting revealed behind a moving nib ---- */
  let auto = null;
  const layoutAuto = () => {
    let fs = Math.max(18, Math.min(46, W / 19));
    const x0 = W * 0.08 + Math.max(18, W * 0.035);
    ctx.font = `${fs}px ${HAND}`;
    const width = (text) => {
      const m = ctx.measureText(text);
      return Math.max(m.width, m.actualBoundingBoxRight) + 2;
    };
    fs *= Math.min(1, (W - x0 - 18) / Math.max(...LINES.map(width)));
    ctx.font = `${fs}px ${HAND}`;
    // sit the handwriting on the ruled lines drawn in CSS (first at 67px, every 38px)
    const roomy = fs > 30 && H >= 350;
    const step = roomy ? 76 : 38;
    const rows = LINES.map((text, i) => ({ text, y: (roomy ? 136 : 98) + step * i, w: width(text) }));
    return { fs, x0, rows, row: 0, x: 0 };
  };
  const startAuto = () => {
    if (!active() || drawn || auto) return;
    auto = layoutAuto();
    last = performance.now();
    sync();
  };
  const autoStep = (dt) => {
    const a = auto, r = a.rows[a.row];
    if (!r) { auto = 'done'; idleSince = performance.now(); return; }
    const from = a.x;
    a.x = Math.min(r.w, a.x + dt * a.fs * 7.5);
    ctx.save();
    ctx.beginPath();
    ctx.rect(a.x0 + from - 1, r.y - a.fs * 1.2, a.x - from + 1.5, a.fs * 1.8);
    ctx.clip();
    ctx.font = `${a.fs}px ${HAND}`;
    ctx.fillStyle = INK;
    ctx.fillText(r.text, a.x0, r.y);
    ctx.restore();
    idleSince = performance.now();
    if (a.x >= r.w) { a.row++; a.x = 0; }
  };

  let last = performance.now();
  const active = () => !reduced && visible && !document.hidden;
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    clearTimeout(timer);
    raf = timer = 0;
  }
  function sync(delay = 600) {
    if (!active()) { stop(); return; }
    clearTimeout(timer);
    timer = 0;
    if (!auto && !drawn) { timer = setTimeout(startAuto, delay); return; }
    if ((!auto || auto === 'done') && performance.now() - idleSince < (drawn ? 2500 : 6000)) {
      timer = setTimeout(sync, Math.max(1, (drawn ? 2500 : 6000) - (performance.now() - idleSince)));
      return;
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    raf = 0;
    if (!active()) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (auto && auto !== 'done') autoStep(dt);
    // the ink slowly dries away
    if (now - idleSince > (drawn ? 2500 : 6000)) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.014)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }
    const idle = now - idleSince;
    if (idle >= (drawn ? 12000 : 15000)) {
      ctx.clearRect(0, 0, W, H);
      auto = null; drawn = false;
      figure.classList.remove('is-used');
      sync(1500);
      return;
    }
    sync();
  }

  if (!reduced) {
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      last = performance.now();
      sync();
    }).observe(canvas);
    document.addEventListener('visibilitychange', () => { last = performance.now(); sync(); });
  }

  const writeAllNow = () => {
    ctx.clearRect(0, 0, W, H);
    const { fs, x0, rows } = layoutAuto();
    ctx.font = `${fs}px ${HAND}`;
    ctx.fillStyle = INK;
    rows.forEach(({ text, y }) => ctx.fillText(text, x0, y));
    auto = 'done';
    idleSince = performance.now();
  };
  if (reduced) writeAllNow();

  // the composer hands the pad a draft; the page writes it out by hand
  const write = (lines) => {
    LINES = lines && lines.length ? lines : DEFAULT_LINES;
    ctx.clearRect(0, 0, W, H);
    drawn = false; prev = null;
    figure.classList.add('is-used');
    if (reduced) { writeAllNow(); return; }
    auto = layoutAuto();
    idleSince = last = performance.now();
    sync();
  };

  return {
    write,
    resize() {
      if (W === canvas.clientWidth && H === canvas.clientHeight && dpr === Math.min(window.devicePixelRatio || 1, 2)) return;
      const old = drawn ? document.createElement('canvas') : null;
      if (old) {
        old.width = canvas.width; old.height = canvas.height;
        old.getContext('2d').drawImage(canvas, 0, 0);
      }
      size();
      if (old) { ctx.drawImage(old, 0, 0, W, H); prev = null; }
      else if (auto) writeAllNow();
      sync();
    },
  };
}
