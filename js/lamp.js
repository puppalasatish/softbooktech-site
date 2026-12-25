// The lamp: a raw WebGL fragment shader. Night ink drifts across the page;
// wherever the "lamp" (pointer) shines, the page becomes lit paper and the
// handwritten notes underneath show through.

const VERT = `
attribute vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
#ifdef GL_OES_standard_derivatives
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uLamp;
uniform float uRadius;
uniform float uIntro;
uniform vec3 uSpark;
uniform float uHold;
uniform sampler2D uNotes;
uniform sampler2D uMark;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
const mat2 M = mat2(1.6, 1.2, -1.2, 1.6);
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++){ v += a * noise(p); p = M * p; a *= 0.5; }
  return v;
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  vec2 p = (frag - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.045;

  // the lamp (computed first: it gently bends the ink around it)
  vec2 L = uLamp;
  float dist = length(p - L);
  float R = max(0.0001, uRadius * uIntro * (1.0 + 0.35 * uHold));
  float halo = exp(-dist * dist / (R * R + 0.0001) * 1.6);

  // a click drops a spark: a ring that travels through the contours
  float spark = 0.0;
  if (uSpark.z > 0.0 && uSpark.z < 2.6) {
    float ds = length(p - uSpark.xy);
    float ring = (ds - uSpark.z * 0.55) * 13.0;
    spark = exp(-ring * ring) * exp(-uSpark.z * 1.3);
  }

  // domain-warped ink
  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.3 + 3.2 * q + vec2(1.7, 9.2) + t * 1.4),
                fbm(p * 1.3 + 3.2 * q + vec2(8.3, 2.8) - t * 1.1));
  float f = fbm(p * 1.5 + 3.0 * r - (p - L) * halo * 0.22) + spark * 0.18;

  // midnight ink, warm and deep
  vec3 night = mix(vec3(0.030, 0.027, 0.024), vec3(0.105, 0.088, 0.068), smoothstep(0.25, 0.85, f));
  night = mix(night, vec3(0.16, 0.10, 0.06), smoothstep(0.6, 1.0, r.x) * 0.35);

  // topographic gold contours — alive even before the lamp moves
  float c = f * 15.0;
  float d = abs(fract(c + 0.5) - 0.5);
  #ifdef GL_OES_standard_derivatives
    float w = max(0.001, fwidth(c) * 1.15);
  #else
    float w = 0.06;
  #endif
  float line = 1.0 - smoothstep(0.0, w, d);
  float major = 1.0 - smoothstep(0.0, w * 1.6, abs(fract(c / 5.0 + 0.5) - 0.5) * 5.0);
  vec3 gold = vec3(0.91, 0.72, 0.43);
  float breathe = 0.75 + 0.25 * sin(c * 0.45 + uTime * 0.5);
  float safe = mix(0.45, 1.0, smoothstep(-0.55, 0.35, p.x + p.y * 0.6)); // quieter behind the headline
  night += gold * line * (0.13 * breathe * safe + 0.55 * halo + 0.9 * spark);
  night += gold * major * 0.07 * safe;

  // a soft ribbon of light drifting across the page
  float band = (p.y + 0.05 - (q.x - 0.5) * 0.9 - p.x * 0.12) * 5.5;
  float ribbon = exp(-band * band);
  night += gold * ribbon * 0.085 * safe;
  night += vec3(1.0, 0.93, 0.8) * spark * 0.35;

  // lit paper
  float edge = (fbm(p * 5.0 + vec2(t * 6.0, -t * 4.0)) - 0.5) * 0.12;
  float lit = 1.0 - smoothstep(R * 0.42, R, dist + edge);
  // the lamp politely dims behind the headline (lower left)
  float hx = uv.x, hy = uv.y;
  float head = (1.0 - smoothstep(0.42, 0.78, hx)) * (1.0 - smoothstep(0.3, 0.52, hy)) * smoothstep(0.03, 0.12, hy);
  lit *= 1.0 - 0.42 * head;
  float fib = noise(frag * 0.35) * 0.5 + noise(frag * 0.09) * 0.5;
  vec3 paper = vec3(0.962, 0.932, 0.875) - fib * 0.05;
  paper -= (f - 0.5) * vec3(0.06, 0.07, 0.09);                 // ink seen through the sheet
  paper *= mix(vec3(1.0, 0.8, 0.55), vec3(1.04, 1.0, 0.95), 1.0 - smoothstep(0.0, R, dist));
  paper *= mix(vec3(1.0), vec3(1.03, 0.93, 0.78), uHold * 0.75);   // tungsten when you lean in
  float notes = texture2D(uNotes, uv).a;
  vec3 inkCol = vec3(0.12, 0.10, 0.16);
  paper = mix(paper, inkCol, notes * 0.88 * (1.0 - uHold * 0.35));

  // the watermark: only under concentrated, held light
  if (uHold > 0.001) {
    float mark = texture2D(uMark, uv).a;
    float focus = uHold * (1.0 - smoothstep(R * 0.12, R * 0.8, dist));
    paper = mix(paper, vec3(0.60, 0.40, 0.17), mark * focus * 0.62);
    paper += vec3(1.0, 0.86, 0.6) * mark * focus * 0.05;
  }

  vec3 col = mix(night, paper, lit);
  col += vec3(0.95, 0.66, 0.32) * halo * (0.2 + 0.14 * uHold) * (1.0 - lit);

  // vignette + grain
  vec2 vq = uv - 0.5;
  col *= 1.0 - dot(vq, vq) * 0.85;
  col += (hash(frag + fract(uTime) * 91.0) - 0.5) * 0.03;
  col *= smoothstep(0.0, 1.0, uIntro);

  gl_FragColor = vec4(col, 1.0);
}
`;

const NOTES = [
  // [text, x, y, size(rel), rotation(deg), color]
  ['idea #47 — a co-pilot that says no.', 0.56, 0.16, 1.15, -3],
  ['useful first. clever second.', 0.08, 0.12, 1.0, -2],
  ['what if the notes wrote themselves?', 0.62, 0.86, 0.95, 2],
  ['keep it small', 0.6, 0.29, 1.1, -6, 'check'],
  ['agents: plan · build · critique · test · write', 0.12, 0.92, 0.85, 1],
  ['paper trading only!!', 0.37, 0.07, 0.9, 3, 'red'],
  ['p. 1', 0.94, 0.06, 0.9, 0],
];

function drawNotes(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  const u = Math.min(w, h * 1.6) / 1000;
  const hand = '"Ink Free", "Segoe Print", "Bradley Hand", Noteworthy, cursive';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // ruled lines + margin
  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  ctx.lineWidth = Math.max(1, u * 1.2);
  const gap = Math.max(26, 44 * u);
  for (let y = gap * 1.5; y < h; y += gap) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.moveTo(w * 0.055, 0); ctx.lineTo(w * 0.055, h); ctx.stroke();

  ctx.fillStyle = '#000';
  ctx.strokeStyle = '#000';
  for (const [text, x, y, s, rot, tone] of NOTES) {
    ctx.save();
    ctx.translate(x * w, y * h);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.globalAlpha = tone === 'red' ? 0.6 : 0.85;
    ctx.font = `${Math.round(30 * u * s)}px ${hand}`;
    ctx.fillText(text, 0, 0);
    if (tone === 'check') {
      const x = ctx.measureText(text).width + 7 * u;
      ctx.lineWidth = Math.max(1, 2 * u);
      ctx.beginPath();
      ctx.moveTo(x, -6 * u); ctx.lineTo(x + 5 * u, -u); ctx.lineTo(x + 14 * u, -13 * u);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.globalAlpha = 0.8;
  ctx.lineWidth = Math.max(1.4, 2.2 * u);
  const line = (pts) => { ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke(); };

  // candlestick sketch, one circled with "veto?"
  const cx = w * 0.7, cy = h * 0.58, cw = 18 * u;
  const candles = [[0, 40, 20, 70, 60], [1, 50, 30, 60, 10], [2, 20, 0, 50, 35], [3, 30, 15, 80, 70], [4, 65, 40, 95, 85], [5, 85, 60, 100, 50]];
  candles.forEach(([i, o, l, hgh, c]) => {
    const x = cx + i * cw * 1.9;
    const Y = (v) => cy - v * 1.6 * u;
    line([[x, Y(l)], [x, Y(hgh)]]);
    const top = Y(Math.max(o, c)), bot = Y(Math.min(o, c));
    if (c >= o) ctx.strokeRect(x - cw / 2, top, cw, bot - top);
    else ctx.fillRect(x - cw / 2, top, cw, bot - top);
  });
  ctx.beginPath();
  ctx.ellipse(cx + 5 * cw * 1.9, cy - 80 * 1.6 * u, cw * 1.6, 44 * u, 0.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = `${Math.round(28 * u)}px ${hand}`;
  ctx.fillText('veto?', cx + 5 * cw * 1.9 + cw * 2, cy - 150 * 1.6 * u * 0.75);

  // agent graph
  const gx = w * 0.2, gy = h * 0.66, gr = 70 * u;
  const nodes = [...Array(5)].map((_, i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    return [gx + Math.cos(a) * gr, gy + Math.sin(a) * gr];
  });
  nodes.forEach(([a, b], i) => nodes.slice(i + 1).forEach(([c, d]) => { ctx.globalAlpha = 0.35; line([[a, b], [c, d]]); }));
  ctx.globalAlpha = 0.85;
  nodes.forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 11 * u, 0, Math.PI * 2); ctx.fillStyle = '#000'; ctx.fill(); });

  // arrow from the headline area toward the co-pilot note
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.moveTo(w * 0.52, h * 0.24);
  ctx.quadraticCurveTo(w * 0.5, h * 0.17, w * 0.545, h * 0.15);
  ctx.stroke();
  line([[w * 0.545 - 14 * u, h * 0.15 - 8 * u], [w * 0.545, h * 0.15], [w * 0.545 - 10 * u, h * 0.15 + 12 * u]]);

  // coffee ring
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 7 * u;
  ctx.beginPath(); ctx.arc(w * 0.9, h * 0.72, 62 * u, 0.3, Math.PI * 1.85); ctx.stroke();
  ctx.lineWidth = 2 * u;
  ctx.beginPath(); ctx.arc(w * 0.9, h * 0.72, 54 * u, 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha = 1;
}

// a paper watermark: compass rose, a ring of lettering and an SB monogram
function drawMark(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  const portrait = w < h;
  const cx = w * (portrait ? 0.5 : 0.6);
  const cy = h * (portrait ? 0.42 : 0.47);
  const r = portrait ? Math.min(w * 0.44, h * 0.3) : h * 0.37;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#fff';
  ctx.lineJoin = 'round';

  const ring = (rr, lw) => { ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2); ctx.stroke(); };
  ring(r, r * 0.012);
  ring(r * 0.965, r * 0.005);
  ring(r * 0.75, r * 0.006);
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    const len = i % 12 === 0 ? 0.06 : i % 4 === 0 ? 0.035 : 0.018;
    ctx.lineWidth = r * (i % 12 === 0 ? 0.008 : 0.004);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75);
    ctx.lineTo(Math.cos(a) * r * (0.75 + len), Math.sin(a) * r * (0.75 + len));
    ctx.stroke();
  }

  // lettering around the ring
  const text = 'SOFTBOOKTECH \u00b7 FOLIO I \u00b7 EST. 2026 \u00b7 ';
  const full = text + text;
  ctx.font = `600 ${Math.round(r * 0.075)}px Georgia, "Times New Roman", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const rt = r * 0.875;
  const step = (Math.PI * 2) / full.length;
  [...full].forEach((c, i) => {
    ctx.save();
    ctx.rotate(-Math.PI / 2 + i * step);
    ctx.translate(rt, 0);
    ctx.rotate(Math.PI / 2);
    ctx.fillText(c, 0, 0);
    ctx.restore();
  });

  // the rose: four long points, four short ones, half filled like an engraving
  const point = (a, len, wid) => {
    ctx.save();
    ctx.rotate(a);
    ctx.lineWidth = r * 0.006;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-wid, -wid); ctx.lineTo(0, -len); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(wid, -wid); ctx.lineTo(0, -len); ctx.closePath(); ctx.stroke();
    ctx.restore();
  };
  for (let i = 0; i < 4; i++) point(Math.PI / 4 + (i * Math.PI) / 2, r * 0.46, r * 0.07);
  for (let i = 0; i < 4; i++) point((i * Math.PI) / 2, r * 0.7, r * 0.1);

  // monogram
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ring(r * 0.2, r * 0.008);
  ring(r * 0.175, r * 0.004);
  ctx.font = `italic 400 ${Math.round(r * 0.2)}px "Iowan Old Style", Palatino, Georgia, serif`;
  ctx.fillText('SB', 0, r * 0.012);
  ctx.restore();
}

export function createLamp(canvas, { reduced = false, onAvailability = () => {} } = {}) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
    return s;
  };
  const U = {};
  let tex, markTex, available = false;
  const init = () => {
    gl.getExtension('OES_standard_derivatives');
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return false;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl.deleteProgram(prog); return false; }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    ['uRes', 'uTime', 'uLamp', 'uRadius', 'uIntro', 'uSpark', 'uHold', 'uNotes', 'uMark'].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
    const makeTex = (unit) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      return t;
    };
    tex = makeTex(0);
    markTex = makeTex(1);
    gl.uniform1i(U.uNotes, 0);
    gl.uniform1i(U.uMark, 1);
    gl.uniform1f(U.uHold, 0);
    return true;
  };

  const notesCanvas = document.createElement('canvas');
  const nctx = notesCanvas.getContext('2d');
  if (!nctx || !init()) return null;
  available = true;

  let scale = 1; // adaptive render scale
  let W = 0, H = 0;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth || window.innerWidth;
    const ch = canvas.clientHeight || window.innerHeight;
    // keep the shader under ~2.2M pixels, whatever the screen
    const cap = Math.sqrt(2.2e6 / (cw * ch * dpr * dpr));
    const s = Math.min(1, cap) * dpr * scale;
    W = Math.max(2, Math.round(cw * s));
    H = Math.max(2, Math.round(ch * s));
    canvas.width = W;
    canvas.height = H;
    gl.viewport(0, 0, W, H);
    notesCanvas.width = W;
    notesCanvas.height = H;
    drawNotes(nctx, W, H);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, notesCanvas);
    if (!reduced) {
      // the watermark is only for held light, so reduced motion never needs it
      drawMark(nctx, W, H);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, markTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, notesCanvas);
      gl.activeTexture(gl.TEXTURE0);
    }
  };

  // lamp state (in shader units: y in [-.5,.5], x scaled by aspect)
  const lamp = { x: 0.25, y: 0.05, tx: 0.25, ty: 0.05, user: false, lastMove: 0 };
  const start = performance.now();
  let running = false, active = false, raf = 0, last = start, slow = 0, needsSize = true;

  const toUnits = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left - rect.width / 2) / rect.height;
    const y = -(clientY - rect.top - rect.height / 2) / rect.height;
    return [x, y];
  };
  const onMove = (e) => {
    if (!active || !available) return;
    const [x, y] = toUnits(e.clientX, e.clientY);
    lamp.tx = x; lamp.ty = y; lamp.user = true; lamp.lastMove = performance.now();
    if (reduced) { lamp.x = x; lamp.y = y; schedule(); }
  };

  // click the page: a spark ripples out through the contour lines
  const spark = { x: 0, y: 0, born: -10 };
  // press and hold: the lamp leans in and the watermark shows
  const hold = { v: 0, down: false, since: 0 };
  const host = canvas.parentElement;
  host.addEventListener('pointermove', onMove, { passive: true });
  host.addEventListener('pointerdown', (e) => {
    onMove(e);
    if (reduced || e.button > 0 || e.target.closest('a, button')) return;
    hold.down = true;
    hold.since = performance.now();
  }, { passive: true });
  const release = () => { hold.down = false; };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => host.addEventListener(t, release, { passive: true }));
  window.addEventListener('blur', release);
  host.addEventListener('contextmenu', (e) => { if (hold.v > 0.05 && !e.target.closest('a, button')) e.preventDefault(); });
  host.addEventListener('click', (e) => {
    if (!active || !available || reduced || hold.v > 0.2 || e.target.closest('a, button')) return;
    [spark.x, spark.y] = toUnits(e.clientX, e.clientY);
    spark.born = performance.now();
  });

  const frame = (now) => {
    raf = 0;
    if (!active || !available || document.hidden || gl.isContextLost()) return;
    if (needsSize) { resize(); needsSize = false; }
    const t = (now - start) / 1000;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;

    // wander when idle
    const aspect = W / H;
    const held = hold.down && now - hold.since >= 400;
    if (held) lamp.lastMove = now;
    hold.v += ((held ? 1 : 0) - hold.v) * (1 - Math.pow(held ? 0.06 : 0.02, dt));
    if (hold.v < 0.002) hold.v = 0;
    const leaning = hold.v > 0.4;
    if (leaning !== host.classList.contains('is-holding')) host.classList.toggle('is-holding', leaning);
    if (!reduced && (!lamp.user || now - lamp.lastMove > 4500)) {
      lamp.tx = Math.sin(t * 0.23) * aspect * 0.32 + Math.sin(t * 0.61) * 0.06;
      lamp.ty = Math.sin(t * 0.31 + 1.2) * 0.22;
    }
    const k = 1 - Math.pow(0.0025, dt);
    lamp.x += (lamp.tx - lamp.x) * k;
    lamp.y += (lamp.ty - lamp.y) * k;

    const intro = reduced ? 1 : Math.min(1, t / 2.2);
    const radius = aspect < 1
      ? Math.max(0.17, Math.min(0.22, 0.12 + aspect * 0.1))
      : Math.max(0.24, Math.min(0.36, 0.2 + aspect * 0.07));
    gl.uniform2f(U.uRes, W, H);
    gl.uniform1f(U.uTime, reduced ? 12 : t);
    gl.uniform2f(U.uLamp, lamp.x, lamp.y);
    gl.uniform1f(U.uRadius, radius);
    gl.uniform1f(U.uHold, hold.v);
    gl.uniform1f(U.uIntro, 1 - Math.pow(1 - intro, 3));
    gl.uniform3f(U.uSpark, spark.x, spark.y, (now - spark.born) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // adaptive quality: if frames are consistently slow, render fewer pixels
    if (dt > 0.024 && t > 2) slow++; else slow = Math.max(0, slow - 1);
    if (slow > 40 && scale > 0.55) { scale = Math.max(0.55, scale - 0.15); slow = 0; needsSize = true; }

    if (running) schedule();
  };

  const schedule = () => { if (!raf && active && available && !document.hidden) raf = requestAnimationFrame(frame); };
  const cancel = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
  const api = {
    setActive(next) {
      if (active === next) return;
      active = next;
      running = active && !reduced;
      if (active) { last = performance.now(); schedule(); }
      else cancel();
    },
    resize() { needsSize = true; schedule(); },
  };
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    available = false;
    cancel();
    onAvailability(false);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    available = init();
    needsSize = true;
    last = performance.now();
    onAvailability(available);
    schedule();
  });
  if (reduced) { lamp.x = lamp.tx = 0.45; lamp.y = lamp.ty = 0.12; }
  return api;
}
