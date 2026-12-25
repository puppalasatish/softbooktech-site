// The blank page: whatever you draw is written in fountain-pen ink and
// slowly dries away. When nobody writes, the page writes to you by itself.

const HAND = '"Ink Free", "Segoe Print", "Bradley Hand", Noteworthy, cursive';
const LINES = ['Dear next idea,', 'I’m listening. Start small —', 'the page will keep up.   — S.'];

export function mountPad(figure, { reduced = false } = {}) {
  const canvas = figure.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  const size = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };
  size();

  let prev = null, lastW = 3, raf = 0, idleSince = performance.now(), drawn = false, visible = false;
  const INK = 'rgba(28, 38, 118, 0.92)';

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
    loop();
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
    const fs = Math.max(18, Math.min(46, W / 19));
    const x0 = W * 0.08 + Math.max(18, W * 0.035);
    ctx.font = `${fs}px ${HAND}`;
    // sit the handwriting on the ruled lines drawn in CSS (first at 67px, every 38px)
    const step = fs > 30 ? 76 : 38;
    const rows = LINES.map((text, i) => ({ text, y: 67 + 38 * (fs > 30 ? 2 : 1) + step * i - 7, w: ctx.measureText(text).width }));
    return { fs, x0, rows, row: 0, x: 0 };
  };
  const startAuto = () => {
    if (drawn || auto) return;
    auto = layoutAuto();
    loop();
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
  function loop() { if (!raf && !reduced) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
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
      if (visible) setTimeout(startAuto, 1500);
      return;
    }
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { last = performance.now(); if (!reduced) setTimeout(startAuto, 600); loop(); }
  }, { threshold: 0.45 });
  io.observe(figure);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) { last = performance.now(); loop(); } });

  const writeAllNow = () => {
    ctx.clearRect(0, 0, W, H);
    auto = layoutAuto();
    while (auto && auto !== 'done') autoStep(1);
  };
  if (reduced) writeAllNow();

  return { resize() { size(); if (reduced && !drawn) writeAllNow(); } };
}
