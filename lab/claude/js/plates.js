// Tiny living illustrations for the lab plates. Each runs only while visible.

const INK = '#16171e';
const SOFT = 'rgba(22,23,30,.35)';
const FAINT = 'rgba(22,23,30,.08)';
const RED = '#c8432a';
const GREEN = '#2f7a4a';
const BLUE = '#2c3a9e';
const SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif';
const MONO = 'ui-monospace,"Cascadia Mono","SF Mono",Consolas,monospace';
const HAND = '"Ink Free","Segoe Print","Bradley Hand",Noteworthy,cursive';

const rand = (a, b) => a + Math.random() * (b - a);

/* ---------------------------------------------------------- co-pilot */
function copilot() {
  let candles = [];
  let price = 100;
  const N = 24;
  const push = () => {
    const o = price;
    const c = o + rand(-2.4, 2.6);
    const h = Math.max(o, c) + rand(0.2, 1.8);
    const l = Math.min(o, c) - rand(0.2, 1.8);
    price = c;
    candles.push({ o, c, h, l });
    if (candles.length > N + 1) candles.shift();
  };
  for (let i = 0; i < N + 1; i++) push();
  let shift = 0, verdict = null, vetoes = 7, taken = 2, judgeAt = 2.2;
  const reasons = ['wick too long', 'volume too thin', 'against the trend', 'chasing the move', 'too close to lunch'];

  return (ctx, w, h, t, dt) => {
    ctx.clearRect(0, 0, w, h);
    const padT = h * 0.2, padB = h * 0.1;
    // grid
    ctx.strokeStyle = FAINT; ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) { const y = padT + ((h - padT - padB) * i) / 5; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    shift += dt * 0.55;
    if (shift >= 1) { shift -= 1; push(); }
    let lo = Infinity, hi = -Infinity;
    candles.forEach((k) => { lo = Math.min(lo, k.l); hi = Math.max(hi, k.h); });
    const Y = (v) => padT + (1 - (v - lo) / (hi - lo || 1)) * (h - padT - padB);
    const step = w / (N - 1.5);
    const cw = step * 0.52;
    candles.forEach((k, i) => {
      const x = (i - shift) * step + step * 0.2;
      const up = k.c >= k.o;
      ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = Math.max(1, w / 400);
      ctx.beginPath(); ctx.moveTo(x, Y(k.h)); ctx.lineTo(x, Y(k.l)); ctx.stroke();
      const top = Y(Math.max(k.o, k.c)), bh = Math.max(1.5, Math.abs(Y(k.o) - Y(k.c)));
      if (up) { ctx.fillStyle = '#ebe1cd'; ctx.fillRect(x - cw / 2, top, cw, bh); ctx.strokeRect(x - cw / 2, top, cw, bh); }
      else ctx.fillRect(x - cw / 2, top, cw, bh);
    });

    // judgement
    judgeAt -= dt;
    if (judgeAt <= 0 && !verdict) {
      const ok = Math.random() < 0.3;
      verdict = { ok, age: 0, reason: ok ? 'clean setup · size small' : reasons[(Math.random() * reasons.length) | 0] };
      ok ? taken++ : vetoes++;
    }
    if (verdict) {
      verdict.age += dt;
      const a = verdict.age;
      const fade = a < 2.2 ? 1 : Math.max(0, 1 - (a - 2.2) / 0.6);
      const col = verdict.ok ? GREEN : RED;
      const bx = w - step * 3.6, by = padT - 6, bw = step * 3.1, bh = h - padT - padB + 12;
      ctx.globalAlpha = fade;
      ctx.setLineDash([5, 4]); ctx.strokeStyle = col; ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, bw, bh); ctx.setLineDash([]);
      // stamp
      const s = Math.min(1, a / 0.18);
      const sc = 1.6 - 0.6 * (1 - Math.pow(1 - s, 3));
      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.rotate(-0.16);
      ctx.scale(sc, sc);
      ctx.globalAlpha = fade * s * 0.92;
      const fs = Math.round(h * 0.15);
      ctx.font = `700 ${fs}px ${MONO}`;
      const label = verdict.ok ? 'TAKE' : 'VETO';
      const tw = ctx.measureText(label).width;
      ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.strokeRect(-tw / 2 - 12, -fs * 0.72, tw + 24, fs * 1.18);
      ctx.fillStyle = col; ctx.textAlign = 'center';
      ctx.fillText(label, 0, fs * 0.28);
      ctx.font = `${Math.round(h * 0.06)}px ${HAND}`;
      ctx.fillText(verdict.reason, 0, fs * 0.95);
      ctx.restore();
      ctx.globalAlpha = 1;
      if (a > 2.8) { verdict = null; judgeAt = rand(1.4, 2.4); }
    }

    // header ticker
    ctx.textAlign = 'left';
    ctx.fillStyle = INK; ctx.font = `600 ${Math.round(h * 0.055)}px ${MONO}`;
    ctx.fillText('NIFTY · 5m · PAPER', w * 0.04, h * 0.1);
    ctx.textAlign = 'right'; ctx.fillStyle = SOFT;
    ctx.fillText(`vetoed ${vetoes} · taken ${taken}`, w * 0.96, h * 0.1);
    ctx.textAlign = 'left';
  };
}

/* ------------------------------------------------------------ agents */
function agents() {
  const names = ['planner', 'builder', 'critic', 'tester', 'scribe'];
  const glow = names.map(() => 0);
  let msgs = [], spawn = 0, build = 128;
  return (ctx, w, h, t, dt) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h * 0.54, r = Math.min(w, h) * 0.33;
    const pts = names.map((_, i) => {
      const a = (i / names.length) * Math.PI * 2 - Math.PI / 2 + Math.sin(t * 0.2) * 0.05;
      return [cx + Math.cos(a) * r * 1.15, cy + Math.sin(a) * r];
    });
    // edges
    ctx.strokeStyle = FAINT; ctx.lineWidth = 1;
    pts.forEach((a, i) => pts.forEach((b, j) => { if (j > i) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(cx, cy, b[0], b[1]); ctx.stroke(); } }));

    spawn -= dt;
    if (spawn <= 0) {
      const from = (Math.random() * 5) | 0;
      let to = (Math.random() * 4) | 0; if (to >= from) to++;
      msgs.push({ from, to, p: 0, col: Math.random() < 0.25 ? RED : Math.random() < 0.5 ? BLUE : INK });
      spawn = rand(0.18, 0.5);
    }
    msgs = msgs.filter((m) => {
      m.p += dt * 0.7;
      const [ax, ay] = pts[m.from], [bx, by] = pts[m.to];
      const e = m.p < 0.5 ? 2 * m.p * m.p : 1 - Math.pow(-2 * m.p + 2, 2) / 2;
      const u = 1 - e;
      const x = u * u * ax + 2 * u * e * cx + e * e * bx;
      const y = u * u * ay + 2 * u * e * cy + e * e * by;
      // trail
      ctx.strokeStyle = m.col; ctx.globalAlpha = 0.25; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(cx, cy, bx, by);
      ctx.globalAlpha = 0.08; ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = m.col;
      ctx.beginPath(); ctx.arc(x, y, Math.max(2.5, w / 140), 0, Math.PI * 2); ctx.fill();
      if (m.p >= 1) { glow[m.to] = 1; if (Math.random() < 0.08) build++; return false; }
      return true;
    });
    // nodes
    const nr = Math.max(9, w / 34);
    pts.forEach(([x, y], i) => {
      glow[i] = Math.max(0, glow[i] - dt * 1.6);
      ctx.fillStyle = 'rgba(255,194,107,' + (glow[i] * 0.55).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x, y, nr * (1.6 + glow[i] * 0.9), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ebe1cd'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, nr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.font = `italic ${Math.round(nr * 1.05)}px ${SERIF}`; ctx.textAlign = 'center';
      ctx.fillText(names[i][0].toUpperCase(), x, y + nr * 0.36);
      ctx.font = `${Math.round(h * 0.045)}px ${MONO}`; ctx.fillStyle = SOFT;
      ctx.fillText(names[i], x, y + nr + h * 0.065);
    });
    ctx.fillStyle = INK; ctx.font = `italic ${Math.round(h * 0.07)}px ${SERIF}`; ctx.textAlign = 'center';
    ctx.fillText(`build #${build}`, cx, cy + h * 0.02);
    ctx.textAlign = 'left';
  };
}

/* ------------------------------------------------------------- notes */
function notes() {
  const script = [
    { text: 'why do good ideas stall?' },
    { text: 'they wait for a perfect plan', strike: true, fix: 'they wait for permission.' },
    { text: 'fix: ship the sketch on tuesday' },
    { text: 'then let the agents review it ✓' },
  ];
  let line = 0, chars = 0, state = 'type', timer = 0, strikeP = 0, fixChars = 0;
  const done = [];
  const reset = () => { line = 0; chars = 0; state = 'type'; timer = 0; strikeP = 0; fixChars = 0; done.length = 0; };

  return (ctx, w, h, t, dt) => {
    ctx.clearRect(0, 0, w, h);
    const gap = h / 7.2;
    ctx.strokeStyle = 'rgba(44,58,158,.16)'; ctx.lineWidth = 1;
    for (let y = gap * 1.4; y < h; y += gap) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(200,67,42,.35)';
    ctx.beginPath(); ctx.moveTo(w * 0.12, 0); ctx.lineTo(w * 0.12, h); ctx.stroke();

    const x0 = w * 0.16;
    const fs = Math.round(gap * 0.5);
    ctx.font = `italic ${fs}px ${SERIF}`;
    ctx.fillStyle = INK;
    const lineY = (i) => gap * 1.4 + gap * (i + 1) - gap * 0.22;
    ctx.fillStyle = SOFT; ctx.font = `${Math.round(gap * 0.3)}px ${MONO}`;
    ctx.fillText('NOTES · p. 12', x0, gap * 0.8);

    timer += dt;
    const cur = script[line];
    if (state === 'type' && cur) {
      if (timer > 0.055) { timer = 0; chars++; }
      if (chars >= cur.text.length) { state = cur.strike ? 'pause' : 'next'; timer = 0; }
    } else if (state === 'pause' && timer > 0.6) { state = 'strike'; timer = 0; }
    else if (state === 'strike') { strikeP = Math.min(1, strikeP + dt * 2.2); if (strikeP >= 1) { state = 'fix'; timer = 0; } }
    else if (state === 'fix') { if (timer > 0.06) { timer = 0; fixChars++; } if (fixChars >= cur.fix.length) { state = 'next'; timer = 0; } }
    else if (state === 'next' && timer > 0.5) {
      done.push({ ...cur, strikeP, fixChars });
      line++; chars = 0; strikeP = 0; fixChars = 0; timer = 0;
      state = line >= script.length ? 'hold' : 'type';
    } else if (state === 'hold' && timer > 3) reset();

    const drawLine = (i, l, n, sp, fc) => {
      const y = lineY(i);
      ctx.font = `italic ${fs}px ${SERIF}`;
      ctx.fillStyle = INK;
      const s = l.text.slice(0, n);
      ctx.fillText(s, x0, y);
      const tw = ctx.measureText(l.text).width;
      if (sp > 0) {
        ctx.strokeStyle = RED; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x0 - 4, y - fs * 0.3);
        ctx.lineTo(x0 - 4 + (tw + 8) * sp, y - fs * 0.34 + Math.sin(sp * 9) * 1.5); ctx.stroke();
      }
      if (fc > 0) {
        ctx.fillStyle = BLUE; ctx.font = `${Math.round(fs * 0.95)}px ${HAND}`;
        ctx.fillText(l.fix.slice(0, fc), x0 + fs * 0.6, y + gap * 0.62);
      }
      return { y, w: ctx.measureText(s).width };
    };
    let row = 0;
    done.forEach((l) => { drawLine(row, l, l.text.length, l.strikeP, l.fixChars); row += l.strike ? 2 : 1; });
    if (cur && state !== 'hold') {
      const r = drawLine(row, cur, chars, strikeP, fixChars);
      if (state === 'type' && Math.floor(t * 2.4) % 2 === 0) {
        ctx.font = `italic ${fs}px ${SERIF}`;
        ctx.fillStyle = INK; ctx.fillRect(x0 + ctx.measureText(cur.text.slice(0, chars)).width + 3, r.y - fs * 0.8, 2, fs);
      }
    }
  };
}

const FACTORIES = { copilot, agents, notes };

export function mountPlates(canvases, { reduced = false } = {}) {
  const items = [...canvases].map((canvas) => {
    const draw = FACTORIES[canvas.dataset.art]();
    return { canvas, ctx: canvas.getContext('2d'), draw, w: 0, h: 0, visible: false, t: 0 };
  });
  const size = (it) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = it.canvas.getBoundingClientRect();
    it.w = r.width; it.h = r.height;
    it.canvas.width = Math.round(r.width * dpr);
    it.canvas.height = Math.round(r.height * dpr);
    it.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  items.forEach(size);

  if (reduced) {
    // pre-roll each illustration to an interesting moment, then hold still
    items.forEach((it) => { for (let i = 0; i < 260; i++) it.draw(it.ctx, it.w, it.h, i / 60, 1 / 60); });
  }

  let raf = 0, last = 0;
  const loop = (now) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    let any = false;
    items.forEach((it) => { if (it.visible) { any = true; it.t += dt; it.draw(it.ctx, it.w, it.h, it.t, dt); } });
    if (any && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf && !reduced) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { const it = items.find((i) => i.canvas === e.target); if (it) it.visible = e.isIntersecting; });
    kick();
  }, { rootMargin: '0px 100px' });
  items.forEach((it) => io.observe(it.canvas));
  document.addEventListener('visibilitychange', kick);

  return { resize() { items.forEach(size); if (reduced) items.forEach((it) => { for (let i = 0; i < 260; i++) it.draw(it.ctx, it.w, it.h, i / 60, 1 / 60); }); } };
}
