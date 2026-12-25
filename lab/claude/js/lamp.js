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
uniform sampler2D uNotes;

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

  // domain-warped ink
  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.3 + 3.2 * q + vec2(1.7, 9.2) + t * 1.4),
                fbm(p * 1.3 + 3.2 * q + vec2(8.3, 2.8) - t * 1.1));
  float f = fbm(p * 1.5 + 3.0 * r);

  vec3 night = mix(vec3(0.022, 0.025, 0.04), vec3(0.055, 0.07, 0.15), smoothstep(0.25, 0.85, f));
  night = mix(night, vec3(0.14, 0.08, 0.15), smoothstep(0.55, 1.0, r.x) * 0.45);
  night += vec3(0.05, 0.06, 0.12) * smoothstep(0.6, 0.95, q.y) * 0.6;

  // luminous contour lines — the ink's "topography"
  float c = f * 16.0;
  float d = abs(fract(c + 0.5) - 0.5);
  #ifdef GL_OES_standard_derivatives
    float w = fwidth(c) * 1.2;
  #else
    float w = 0.06;
  #endif
  float line = 1.0 - smoothstep(0.0, w, d);
  float band = smoothstep(0.38, 0.62, f) * (0.55 + 0.45 * sin(c * 0.5 + uTime * 0.4));
  vec3 gold = vec3(1.0, 0.72, 0.38);

  // the lamp
  vec2 L = uLamp;
  float dist = length(p - L);
  float edge = (fbm(p * 5.0 + vec2(t * 6.0, -t * 4.0)) - 0.5) * 0.12;
  float R = uRadius * uIntro;
  float lit = 1.0 - smoothstep(R * 0.42, R, dist + edge);
  float halo = exp(-dist * dist / (R * R + 0.0001) * 1.6);

  night += gold * line * band * (0.3 + 0.7 * halo);
  night += gold * smoothstep(0.62, 0.9, f) * 0.05;

  // lit paper
  float fib = noise(frag * 0.35) * 0.5 + noise(frag * 0.09) * 0.5;
  vec3 paper = vec3(0.955, 0.925, 0.86) - fib * 0.05;
  paper -= (f - 0.5) * vec3(0.07, 0.08, 0.1);                 // ink seen through the sheet
  paper *= mix(vec3(1.0, 0.78, 0.52), vec3(1.04, 1.0, 0.95), smoothstep(R, 0.0, dist));
  float notes = texture2D(uNotes, uv).a;
  vec3 inkCol = vec3(0.1, 0.13, 0.33);
  paper = mix(paper, inkCol, notes * 0.9);

  vec3 col = mix(night, paper, lit);
  col += vec3(1.0, 0.6, 0.25) * halo * 0.22 * (1.0 - lit);

  // vignette + grain
  vec2 vq = uv - 0.5;
  col *= 1.0 - dot(vq, vq) * 0.9;
  col += (hash(frag + fract(uTime) * 91.0) - 0.5) * 0.035;
  col *= smoothstep(0.0, 1.0, uIntro);

  gl_FragColor = vec4(col, 1.0);
}
`;

const NOTES = [
  // [text, x, y, size(rel), rotation(deg), color]
  ['idea #47 — a co-pilot that says no.', 0.56, 0.16, 1.15, -3],
  ['useful first. clever second.', 0.08, 0.12, 1.0, -2],
  ['what if the notes wrote themselves?', 0.62, 0.86, 0.95, 2],
  ['keep it small ✓', 0.83, 0.42, 1.1, -6],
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

export function createLamp(canvas, { reduced = false } = {}) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  gl.getExtension('OES_standard_derivatives');

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = {};
  ['uRes', 'uTime', 'uLamp', 'uRadius', 'uIntro', 'uNotes'].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(U.uNotes, 0);

  const notesCanvas = document.createElement('canvas');
  const nctx = notesCanvas.getContext('2d');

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
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, notesCanvas);
  };

  // lamp state (in shader units: y in [-.5,.5], x scaled by aspect)
  const lamp = { x: 0.25, y: 0.05, tx: 0.25, ty: 0.05, user: false, lastMove: 0 };
  const start = performance.now();
  let running = false, raf = 0, last = start, slow = 0;

  const toUnits = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left - rect.width / 2) / rect.height;
    const y = -(clientY - rect.top - rect.height / 2) / rect.height;
    return [x, y];
  };
  const onMove = (e) => {
    const [x, y] = toUnits(e.clientX, e.clientY);
    lamp.tx = x; lamp.ty = y; lamp.user = true; lamp.lastMove = performance.now();
    if (reduced) { lamp.x = x; lamp.y = y; if (!raf) raf = requestAnimationFrame(frame); }
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onMove, { passive: true });

  const frame = (now) => {
    raf = 0;
    const t = (now - start) / 1000;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;

    // wander when idle
    const aspect = W / H;
    if (!reduced && (!lamp.user || now - lamp.lastMove > 4500)) {
      lamp.tx = Math.sin(t * 0.23) * aspect * 0.32 + Math.sin(t * 0.61) * 0.06;
      lamp.ty = Math.sin(t * 0.31 + 1.2) * 0.22;
    }
    const k = 1 - Math.pow(0.0025, dt);
    lamp.x += (lamp.tx - lamp.x) * k;
    lamp.y += (lamp.ty - lamp.y) * k;

    const intro = reduced ? 1 : Math.min(1, t / 2.2);
    const radius = Math.max(0.24, Math.min(0.36, 0.2 + aspect * 0.07));
    gl.uniform2f(U.uRes, W, H);
    gl.uniform1f(U.uTime, reduced ? 12 : t);
    gl.uniform2f(U.uLamp, lamp.x, lamp.y);
    gl.uniform1f(U.uRadius, radius);
    gl.uniform1f(U.uIntro, 1 - Math.pow(1 - intro, 3));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // adaptive quality: if frames are consistently slow, render fewer pixels
    if (dt > 0.024 && t > 2) slow++; else slow = Math.max(0, slow - 1);
    if (slow > 40 && scale > 0.55) { scale -= 0.15; slow = 0; resize(); }

    if (running && !reduced) raf = requestAnimationFrame(frame);
  };

  const api = {
    lamp,
    play() {
      if (running) return;
      running = true;
      last = performance.now();
      if (!raf) raf = requestAnimationFrame(frame);
    },
    pause() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; },
    resize() { resize(); if (reduced || !running) requestAnimationFrame(frame); },
    renderOnce() { requestAnimationFrame(frame); },
  };
  resize();
  if (reduced) { lamp.x = lamp.tx = 0.45; lamp.y = lamp.ty = 0.12; }
  return api;
}
