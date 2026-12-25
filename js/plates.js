// Living, engraved illustrations for the lab plates. Each runs only while visible.

const INK = '#171411';
const SOFT = 'rgba(23,20,17,.5)';
const FAINT = 'rgba(23,20,17,.07)';
const RED = '#b8422c';
const GREEN = '#1d7a4c';
const GOLD = '#a86a1c';
const BLUE = '#2c3a9e';
const PAPER = '#f3ebdb';
const SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif';
const MONO = 'ui-monospace,"Cascadia Mono","SF Mono",Consolas,monospace';
const HAND = '"Ink Free","Segoe Print","Bradley Hand",Noteworthy,cursive';

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - clamp(t), 3);

function seeded(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* engraved plate furniture: hairline grid, corner ticks, a figure caption */
function frame(ctx, w, h, caption) {
  ctx.clearRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#f1e8d6');
  g.addColorStop(1, '#e6dac3');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const step = Math.max(14, w / 18);
  ctx.strokeStyle = FAINT; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = step; x < w; x += step) { ctx.moveTo(Math.round(x) + 0.5, 0); ctx.lineTo(Math.round(x) + 0.5, h); }
  for (let y = step; y < h; y += step) { ctx.moveTo(0, Math.round(y) + 0.5); ctx.lineTo(w, Math.round(y) + 0.5); }
  ctx.stroke();
  const m = 8, k = 10;
  ctx.strokeStyle = 'rgba(23,20,17,.45)';
  ctx.beginPath();
  [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.moveTo(x, y + k * sy); ctx.lineTo(x, y); ctx.lineTo(x + k * sx, y);
  });
  ctx.stroke();
  if (caption) {
    ctx.fillStyle = SOFT;
    ctx.font = `500 ${Math.max(8.5, Math.round(h * 0.036))}px ${MONO}`;
    ctx.textAlign = 'left';
    ctx.fillText(caption.toUpperCase(), m + 6, h - m - 5);
  }
}

/* ------------------------------------------------- co-pilot (interactive) */
// Deterministic paper-trading scenarios. Prices are illustrative, not data.
const SCENARIOS = [
  {
    call: 'veto', tag: 'stretched', time: '10:25', seed: 11,
    reason: 'Stretched far above VWAP with a long upper wick — skip the chase.',
    mid: (i, n) => 100 + i * 0.32 + (i > n - 6 ? Math.pow(i - (n - 6), 2) * 0.42 : 0),
    vol: (i, n) => (i > n - 4 ? 1.4 : 0.8),
    last: (p) => ({ o: p, c: p + 0.5, h: p + 3.4, l: p - 0.3 }),
  },
  {
    call: 'take', tag: 'retest ✓', time: '11:05', seed: 23,
    reason: 'Clean VWAP retest, tight base, volume 1.9× — take it, small size.',
    mid: (i) => (i < 11 ? 100 + i * 0.55 : i < 15 ? 105.5 - (i - 11) * 0.75 : 102.6 + Math.sin(i) * 0.12),
    vol: (i) => (i < 11 ? 1 : 0.55),
    last: (p) => ({ o: p - 0.1, c: p + 1.5, h: p + 1.7, l: p - 0.3 }),
    lastVol: 1.9,
  },
  {
    call: 'veto', tag: 'thin vol', time: '13:10', seed: 37,
    reason: 'Thin volume in the 1:10 pm lunch lull — no edge, veto.',
    mid: (i) => 101 + Math.sin(i * 0.9) * 0.55 + Math.sin(i * 0.31) * 0.3,
    vol: (i) => (i < 5 ? 1 : 0.32),
    last: (p) => ({ o: p, c: p + 0.08, h: p + 0.45, l: p - 0.4 }),
    lastVol: 0.3,
  },
  {
    call: 'take', tag: 'ORB hold', time: '09:50', seed: 41, orb: 4,
    reason: 'Opening-range breakout holds above VWAP — take, paper size.',
    mid: (i, n) => (i < 4 ? 100.8 + Math.sin(i * 2.1) * 0.9 : i < n - 5 ? 100.9 + Math.sin(i * 1.3) * 0.5 : 102.6 + (i - (n - 5)) * 0.35),
    vol: (i, n) => (i < 4 ? 1.3 : i < n - 5 ? 0.6 : 1.25),
    last: (p) => ({ o: p - 0.1, c: p + 0.9, h: p + 1.1, l: p - 0.25 }),
    lastVol: 1.6,
  },
];
const N = 22;
SCENARIOS.forEach((s) => {
  const r = seeded(s.seed);
  const k = [];
  let prev = s.mid(0, N);
  for (let i = 0; i < N - 1; i++) {
    const target = s.mid(i + 1, N) + (r() - 0.5) * 0.5;
    const o = prev, c = target;
    k.push({ o, c, h: Math.max(o, c) + r() * 0.6 + 0.1, l: Math.min(o, c) - r() * 0.6 - 0.1, v: s.vol(i, N) * (0.7 + r() * 0.6) });
    prev = c;
  }
  const L = s.last(prev);
  const base = k.slice(-8).reduce((a, b) => a + b.v, 0) / 8;
  k.push({ ...L, v: s.lastVol ? base * s.lastVol : s.vol(N - 1, N) });
  let pv = 0, vv = 0;
  k.forEach((c) => { pv += ((c.h + c.l + c.c) / 3) * c.v; vv += c.v; c.vwap = pv / vv; });
  s.candles = k;
  s.lo = Math.min(...k.map((c) => Math.min(c.l, c.vwap)));
  s.hi = Math.max(...k.map((c) => Math.max(c.h, c.vwap)));
  s.vmax = Math.max(...k.map((c) => c.v));
});

function copilot(env) {
  let idx = 0, age = env.reduced ? 99 : 0, idle = 0, touched = false;
  const api = {
    count: SCENARIOS.length,
    onChange: null,
    current: () => SCENARIOS[idx],
    index: () => idx,
    next(user) {
      if (user) touched = true;
      idx = (idx + 1) % SCENARIOS.length;
      age = env.reduced ? 99 : 0;
      idle = 0;
      api.onChange && api.onChange(SCENARIOS[idx], idx, SCENARIOS.length);
      env.redraw();
    },
  };

  const draw = (ctx, w, h, t, dt) => {
    age += dt;
    const s = SCENARIOS[idx];
    const col = s.call === 'veto' ? RED : GREEN;
    frame(ctx, w, h, `Fig. 2.1 — setup ${idx + 1}: ${s.tag.replace(' ✓', '')}`);

    const L = w * 0.05, R = w * 0.86, T = h * 0.16, B = h * 0.66, VT = h * 0.72, VB = h * 0.86;
    const Y = (v) => T + (1 - (v - s.lo) / (s.hi - s.lo)) * (B - T);
    const step = (R - L) / N;
    const cw = step * 0.56;
    const X = (i) => L + step * (i + 0.5);

    // header
    const fsH = Math.max(9, Math.round(h * 0.048));
    ctx.font = `600 ${fsH}px ${MONO}`;
    ctx.fillStyle = INK; ctx.textAlign = 'left';
    ctx.fillText('NIFTY · 5m · PAPER', L, h * 0.095);
    ctx.textAlign = 'right'; ctx.fillStyle = SOFT;
    ctx.fillText(`${s.time} IST`, w - L, h * 0.095);

    // price axis
    ctx.font = `${Math.max(8, Math.round(h * 0.034))}px ${MONO}`;
    ctx.textAlign = 'left';
    for (let j = 0; j <= 2; j++) {
      const v = s.lo + ((s.hi - s.lo) * j) / 2;
      const y = Y(v);
      ctx.strokeStyle = 'rgba(23,20,17,.12)';
      ctx.beginPath(); ctx.moveTo(R + 4, y); ctx.lineTo(R + 9, y); ctx.stroke();
      ctx.fillStyle = SOFT;
      ctx.fillText((v * 224).toFixed(0), R + 12, y + 3);
    }

    // opening range band
    if (s.orb) {
      const orb = s.candles.slice(0, s.orb);
      const top = Y(Math.max(...orb.map((c) => c.h))), bot = Y(Math.min(...orb.map((c) => c.l)));
      ctx.fillStyle = 'rgba(168,106,28,.1)';
      ctx.fillRect(L, top, R - L, bot - top);
      ctx.strokeStyle = 'rgba(168,106,28,.5)'; ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(L, top); ctx.lineTo(R, top); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = GOLD; ctx.fillText('OPENING RANGE', L + 4, top - 4);
    }

    // candles draw in, left to right
    const shown = clamp(age / 1.5) * N;
    ctx.lineWidth = Math.max(1, w / 380);
    s.candles.forEach((c, i) => {
      const p = clamp(shown - i);
      if (p <= 0) return;
      const x = X(i);
      const last = i === N - 1;
      const cc = c.o + (c.c - c.o) * ease(p);
      const up = c.c >= c.o;
      ctx.globalAlpha = 0.25 + 0.75 * p;
      ctx.strokeStyle = INK; ctx.fillStyle = INK;
      ctx.beginPath(); ctx.moveTo(x, Y(c.o + (c.h - c.o) * ease(p))); ctx.lineTo(x, Y(c.o + (c.l - c.o) * ease(p))); ctx.stroke();
      const top = Y(Math.max(c.o, cc)), bh = Math.max(1.5, Math.abs(Y(c.o) - Y(cc)));
      if (up) { ctx.fillStyle = last ? '#fff8ea' : PAPER; ctx.fillRect(x - cw / 2, top, cw, bh); ctx.strokeRect(x - cw / 2, top, cw, bh); }
      else ctx.fillRect(x - cw / 2, top, cw, bh);
      // volume
      const vh = (c.v / s.vmax) * (VB - VT) * ease(p);
      ctx.fillStyle = last ? col : 'rgba(23,20,17,.22)';
      ctx.fillRect(x - cw / 2, VB - vh, cw, vh);
      ctx.globalAlpha = 1;
    });
    ctx.strokeStyle = 'rgba(23,20,17,.25)';
    ctx.beginPath(); ctx.moveTo(L, VB + 0.5); ctx.lineTo(R, VB + 0.5); ctx.stroke();

    // VWAP, dashed in gold
    const vp = clamp((age - 0.4) / 1.3);
    if (vp > 0) {
      const upto = Math.max(1, Math.round(vp * N));
      ctx.strokeStyle = GOLD; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let i = 0; i < upto; i++) { const y = Y(s.candles[i].vwap); i ? ctx.lineTo(X(i), y) : ctx.moveTo(X(i), y); }
      ctx.stroke(); ctx.setLineDash([]);
      if (vp >= 1) {
        ctx.fillStyle = GOLD; ctx.font = `600 ${Math.max(8, Math.round(h * 0.036))}px ${MONO}`;
        ctx.textAlign = 'left';
        ctx.fillText('VWAP', R + 12, Y(s.candles[N - 1].vwap) + 3);
      }
    }

    // focus ring on the candle being judged + leader line + tag
    const rp = clamp((age - 1.7) / 0.6);
    if (rp > 0) {
      const c = s.candles[N - 1];
      const x = X(N - 1), y = (Y(c.h) + Y(c.l)) / 2;
      const rr = Math.max(cw * 1.5, (Y(c.l) - Y(c.h)) * 0.75);
      ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(x, y, rr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease(rp)); ctx.stroke();
      ctx.setLineDash([]);
      if (rp >= 1) {
        const lx = x - rr * 0.7, ly = y - rr * 0.7, tx = lx - w * 0.07, ty = Math.max(T + 4, ly - h * 0.06);
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(tx, ty); ctx.lineTo(tx - w * 0.03, ty); ctx.stroke();
        ctx.fillStyle = col; ctx.textAlign = 'right';
        ctx.font = `${Math.max(11, Math.round(h * 0.06))}px ${HAND}`;
        ctx.fillText(s.tag, tx - w * 0.035, ty + 4);
      }
    }

    // the stamp
    const sp = clamp((age - 2.3) / 0.22);
    if (sp > 0) {
      const sc = 1.5 - 0.5 * ease(sp);
      ctx.save();
      ctx.translate(w * 0.34, h * 0.36);
      ctx.rotate(-0.14);
      ctx.scale(sc, sc);
      ctx.globalAlpha = sp * 0.9;
      const fs = Math.round(h * 0.12);
      ctx.font = `700 ${fs}px ${MONO}`;
      const label = s.call.toUpperCase();
      const tw = ctx.measureText(label).width;
      ctx.strokeStyle = col; ctx.lineWidth = 2.5;
      ctx.strokeRect(-tw / 2 - 10, -fs * 0.78, tw + 20, fs * 1.08);
      ctx.lineWidth = 1;
      ctx.strokeRect(-tw / 2 - 6, -fs * 0.7, tw + 12, fs * 0.92);
      ctx.fillStyle = col; ctx.textAlign = 'center';
      ctx.fillText(label, 0, fs * 0.08);
      ctx.restore();
    }
    ctx.textAlign = 'left';

    // auto-turn to the next setup until the reader takes over
    if (!touched && !env.reduced && age > 6.5) {
      idle += dt;
      if (idle > 0) api.next(false);
    }
  };
  return { draw, api };
}

/* ------------------------------------------------------------ agents */
function agents() {
  const names = ['planner', 'builder', 'critic', 'tester', 'scribe'];
  const glow = names.map(() => 0);
  let msgs = [], spawn = 0, build = 128;
  const draw = (ctx, w, h, t, dt) => {
    frame(ctx, w, h, 'Fig. 2.2 — five agents, one shared table');
    const cx = w / 2, cy = h * 0.5, r = Math.min(w, h) * 0.31;
    // orbits + crosshair
    ctx.strokeStyle = 'rgba(23,20,17,.18)'; ctx.lineWidth = 1;
    ctx.setLineDash([2, 4]);
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.15, r, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.62, r * 0.54, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(23,20,17,.28)';
    ctx.beginPath();
    ctx.moveTo(cx - r * 1.4, cy); ctx.lineTo(cx - r * 0.25, cy);
    ctx.moveTo(cx + r * 0.25, cy); ctx.lineTo(cx + r * 1.4, cy);
    ctx.moveTo(cx, cy - r * 1.2); ctx.lineTo(cx, cy - r * 0.25);
    ctx.moveTo(cx, cy + r * 0.25); ctx.lineTo(cx, cy + r * 1.2);
    ctx.stroke();

    const pts = names.map((_, i) => {
      const a = (i / names.length) * Math.PI * 2 - Math.PI / 2 + t * 0.06;
      return [cx + Math.cos(a) * r * 1.15, cy + Math.sin(a) * r, a];
    });

    spawn -= dt;
    if (spawn <= 0) {
      const from = (Math.random() * 5) | 0;
      let to = (Math.random() * 4) | 0; if (to >= from) to++;
      msgs.push({ from, to, p: 0, col: Math.random() < 0.22 ? RED : Math.random() < 0.5 ? GOLD : INK });
      spawn = rand(0.2, 0.55);
    }
    msgs = msgs.filter((m) => {
      m.p += dt * 0.7;
      const [ax, ay] = pts[m.from], [bx, by] = pts[m.to];
      const e = m.p < 0.5 ? 2 * m.p * m.p : 1 - Math.pow(-2 * m.p + 2, 2) / 2;
      const u = 1 - e;
      const x = u * u * ax + 2 * u * e * cx + e * e * bx;
      const y = u * u * ay + 2 * u * e * cy + e * e * by;
      ctx.strokeStyle = m.col; ctx.globalAlpha = 0.14; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(cx, cy, bx, by); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = m.col;
      ctx.beginPath(); ctx.arc(x, y, Math.max(2.2, w / 160), 0, Math.PI * 2); ctx.fill();
      if (m.p >= 1) { glow[m.to] = 1; if (Math.random() < 0.08) build++; return false; }
      return true;
    });

    const nr = Math.max(9, w / 34);
    const fl = Math.max(8.5, Math.round(h * 0.04));
    pts.forEach(([x, y, a], i) => {
      glow[i] = Math.max(0, glow[i] - dt * 1.6);
      ctx.fillStyle = `rgba(232,184,109,${(glow[i] * 0.55).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, y, nr * (1.5 + glow[i] * 0.9), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = PAPER; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(x, y, nr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, nr * 0.72, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(23,20,17,.25)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = INK; ctx.font = `italic ${Math.round(nr * 1.05)}px ${SERIF}`; ctx.textAlign = 'center';
      ctx.fillText(names[i][0].toUpperCase(), x, y + nr * 0.36);
      // leader line + mono label, pushed outward
      const ox = Math.cos(a), oy = Math.sin(a);
      const lx = x + ox * nr * 1.25, ly = y + oy * nr * 1.25;
      const ex = x + ox * nr * 2.3, ey = y + oy * nr * 2.3;
      const side = ox >= 0 ? 1 : -1;
      ctx.strokeStyle = 'rgba(23,20,17,.4)';
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(ex, ey); ctx.lineTo(ex + side * nr * 0.8, ey); ctx.stroke();
      ctx.font = `500 ${fl}px ${MONO}`; ctx.fillStyle = SOFT; ctx.textAlign = side > 0 ? 'left' : 'right';
      ctx.fillText(names[i].toUpperCase(), ex + side * nr * 0.95, ey + fl * 0.35);
    });
    ctx.fillStyle = INK; ctx.font = `italic ${Math.round(h * 0.068)}px ${SERIF}`; ctx.textAlign = 'center';
    ctx.fillText(`build #${build}`, cx, cy - h * 0.035);
    ctx.textAlign = 'left';
  };
  return { draw };
}

/* ------------------------------------------------------------- notes */
function notes() {
  const script = [
    { text: 'why do good ideas stall?' },
    { text: 'they wait for a perfect plan', strike: true, fix: 'they wait for permission.' },
    { text: 'fix: ship the sketch on tuesday' },
    { text: 'then let the agents review it ✓' },
  ];
  let line = 0, chars = 0, state = 'type', timer = 0, strikeP = 0, fixChars = 0, keepP = 0;
  const done = [];
  const reset = () => { line = 0; chars = 0; state = 'type'; timer = 0; strikeP = 0; fixChars = 0; keepP = 0; done.length = 0; };

  const draw = (ctx, w, h, t, dt) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f7f0e2'); g.addColorStop(1, '#efe5d1');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const gap = h / 7.4;
    ctx.strokeStyle = 'rgba(44,58,158,.14)'; ctx.lineWidth = 1;
    for (let y = gap * 1.4; y < h - gap * 0.4; y += gap) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(184,66,44,.4)';
    ctx.beginPath(); ctx.moveTo(w * 0.13, 0); ctx.lineTo(w * 0.13, h); ctx.stroke();
    // binding holes
    ctx.fillStyle = 'rgba(23,20,17,.1)';
    [0.22, 0.5, 0.78].forEach((p) => { ctx.beginPath(); ctx.arc(w * 0.045, h * p, Math.max(3, w * 0.012), 0, Math.PI * 2); ctx.fill(); });

    const x0 = w * 0.17;
    const fs = Math.round(gap * 0.48);
    const lineY = (i) => gap * 1.4 + gap * (i + 1) - gap * 0.22;
    ctx.fillStyle = SOFT; ctx.font = `500 ${Math.round(gap * 0.28)}px ${MONO}`;
    ctx.fillText('NOTES · P. 12', x0, gap * 0.85);
    ctx.textAlign = 'right';
    ctx.fillText('FIG. 2.3', w - w * 0.05, gap * 0.85);
    ctx.textAlign = 'left';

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
    } else if (state === 'hold') { keepP = Math.min(1, keepP + dt * 1.4); if (timer > 3.4) reset(); }

    const drawLine = (i, n, l, k, sp, fc) => {
      const y = lineY(i);
      ctx.fillStyle = RED; ctx.font = `${Math.round(fs * 0.62)}px ${MONO}`; ctx.textAlign = 'right';
      ctx.fillText(`${String(n).padStart(2, '0')}.`, w * 0.115, y);
      ctx.textAlign = 'left';
      ctx.font = `italic ${fs}px ${SERIF}`;
      ctx.fillStyle = INK;
      ctx.fillText(l.text.slice(0, k), x0, y);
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
      return { y, tw };
    };
    let row = 0, last = null;
    done.forEach((l, i) => { last = drawLine(row, i + 1, l, l.text.length, l.strikeP, l.fixChars); row += l.strike ? 2 : 1; });
    if (cur && state !== 'hold') {
      const r = drawLine(row, line + 1, cur, chars, strikeP, fixChars);
      if (state === 'type' && Math.floor(t * 2.4) % 2 === 0) {
        ctx.font = `italic ${fs}px ${SERIF}`;
        ctx.fillStyle = INK; ctx.fillRect(x0 + ctx.measureText(cur.text.slice(0, chars)).width + 3, r.y - fs * 0.8, 2, fs);
      }
    }
    // circle the keeper
    if (state === 'hold' && last) {
      const ex = x0 + last.tw / 2, ey = last.y - fs * 0.3;
      ctx.strokeStyle = RED; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(ex, ey, last.tw / 2 + 14, fs * 0.85, -0.03, -2.6, -2.6 + Math.PI * 2.1 * ease(keepP)); ctx.stroke();
      if (keepP > 0.7) {
        ctx.globalAlpha = clamp((keepP - 0.7) / 0.3);
        ctx.fillStyle = RED; ctx.font = `${Math.round(fs * 1.05)}px ${HAND}`; ctx.textAlign = 'right';
        ctx.fillText('keep', w - w * 0.05, ey - fs * 1.25);
        ctx.globalAlpha = 1; ctx.textAlign = 'left';
      }
    }
  };
  return { draw };
}

const FACTORIES = { copilot, agents, notes };

export function mountPlates(canvases, { reduced = false } = {}) {
  const api = {};
  const items = [...canvases].map((canvas) => {
    const it = { canvas, ctx: canvas.getContext('2d'), w: 0, h: 0, visible: false, t: 0 };
    const made = FACTORIES[canvas.dataset.art]({
      reduced,
      redraw: () => { if (!document.hidden && (reduced || !it.visible)) paint(it, 0); },
    });
    it.draw = made.draw;
    if (made.api) api[canvas.dataset.art] = made.api;
    return it;
  });
  function paint(it, dt) { if (it.ctx && it.w > 0) it.draw(it.ctx, it.w, it.h, it.t, dt); }
  const size = (it) => {
    if (!it.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    it.w = it.canvas.clientWidth; it.h = it.canvas.clientHeight;
    it.canvas.width = Math.max(1, Math.round(it.w * dpr));
    it.canvas.height = Math.max(1, Math.round(it.h * dpr));
    it.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  // reduced motion: pre-roll each illustration to an interesting moment, then hold still
  const still = () => items.forEach((it) => {
    if (!it.ctx) return;
    if (it.canvas.dataset.art === 'copilot') { paint(it, 0); return; }
    for (let i = 0; i < 260; i++) { it.t = i / 60; paint(it, 1 / 60); }
  });
  items.forEach(size);
  if (reduced) still(); else items.forEach((it) => paint(it, 0));

  let raf = 0, last = 0;
  const loop = (now) => {
    raf = 0;
    if (document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    let any = false;
    items.forEach((it) => { if (it.visible) { any = true; it.t += dt; paint(it, dt); } });
    if (any && !document.hidden) raf = requestAnimationFrame(loop);
  };
  if (!reduced) {
    const sync = () => {
      if (document.hidden || !items.some((it) => it.visible)) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { items.find((it) => it.canvas === e.target).visible = e.isIntersecting; });
      sync();
    });
    items.filter((it) => it.ctx).forEach((it) => io.observe(it.canvas));
    document.addEventListener('visibilitychange', sync);
  }

  return { ...api, resize() { items.forEach(size); items.forEach((it) => paint(it, 0)); } };
}
