/**
 * Luminous Folio — Real-time WebGL Shader (with Canvas2D fallback)
 * Renders undulating silk/parchment ribbons of light & topographic ink contours.
 * - Caps devicePixelRatio at 2
 * - Pauses automatically when offscreen or tab hidden
 * - Honors prefers-reduced-motion (renders one crisp static frame)
 * - Smoothly morphs between Midnight Ink (0.0) and Daylight Vellum (1.0)
 */

const VERTEX_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SRC = `
  precision highp float;

  varying vec2 v_uv;

  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_theme;      // 0.0 = Midnight Ink, 1.0 = Daylight Vellum
  uniform vec3 u_spark;       // xy = click position in UV, z = spark age

  // Smooth hash & value noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 uv = v_uv;
    vec2 p = (uv - 0.5) * aspect;
    vec2 m = (u_mouse - 0.5) * aspect;

    float t = u_time * 0.19;

    // Book-spine symmetry warp: gently curves outward from a subtle central fold
    float fold = abs(p.x) * 0.55;
    vec2 q = vec2(
      fbm(p * 1.65 + vec2(t * 0.7, -t * 0.35) + vec2(fold, 0.0)),
      fbm(p * 1.65 + vec2(-t * 0.4, t * 0.6) + vec2(4.2, 1.9))
    );

    // Cursor reading-lamp influence
    float distMouse = length(p - m);
    float lamp = exp(-distMouse * distMouse * 3.8);

    // Click spark ripple
    vec2 sp = (u_spark.xy - 0.5) * aspect;
    float sparkAge = u_spark.z;
    float sparkWave = 0.0;
    if (sparkAge > 0.0 && sparkAge < 2.6) {
      float dSpark = length(p - sp);
      float ring = exp(-pow((dSpark - sparkAge * 0.52) * 14.0, 2.0));
      sparkWave = ring * exp(-sparkAge * 1.35);
    }

    // Domain-warped parchment elevation
    float h = fbm(p * 1.85 + 1.55 * q + vec2(0.0, t * 0.25) - (p - m) * lamp * 0.18);
    h += sparkWave * 0.24;

    // Topographic ink contour lines (delicate glowing filaments on the page)
    float contourFreq = 16.0;
    float cVal = fract(h * contourFreq);
    float line = smoothstep(0.05, 0.0, cVal) + smoothstep(0.95, 1.0, cVal);
    line *= 0.42 + 0.58 * lamp;

    // Flowing luminous silk ribbons (pages turning into light)
    float ribbonA = exp(-pow((p.y + 0.06 - (h - 0.5) * 0.92) * 5.2, 2.0));
    float ribbonB = exp(-pow((p.y - 0.18 - (q.x - 0.5) * 0.85) * 6.4, 2.0));
    float ribbon = clamp(ribbonA * 0.78 + ribbonB * 0.52, 0.0, 1.0);

    // Subtle central book-spine beam
    float spineGlow = exp(-abs(p.x) * 9.5) * (0.25 + 0.45 * h);

    // Midnight Ink palette
    vec3 inkBg = vec3(0.043, 0.039, 0.035);
    vec3 inkDeep = vec3(0.095, 0.082, 0.066);
    vec3 inkAmber = vec3(0.910, 0.722, 0.427);
    vec3 inkCream = vec3(0.960, 0.930, 0.880);
    vec3 inkSage = vec3(0.560, 0.890, 0.706);

    vec3 colInk = mix(inkBg, inkDeep, smoothstep(0.2, 0.85, h));
    colInk += inkAmber * ribbon * (0.34 + 0.32 * lamp);
    colInk += inkCream * pow(ribbon, 3.0) * 0.24;
    colInk += inkAmber * line * (0.28 + 0.48 * lamp);
    colInk += inkSage * ribbonB * 0.09;
    colInk += inkAmber * spineGlow * 0.18;
    colInk += inkCream * sparkWave * 0.52;

    // Daylight Vellum palette
    vec3 velBg = vec3(0.961, 0.937, 0.894);
    vec3 velWarm = vec3(0.905, 0.855, 0.768);
    vec3 velGold = vec3(0.750, 0.510, 0.220);
    vec3 velSepia = vec3(0.220, 0.175, 0.130);

    vec3 colVel = mix(velBg, velWarm, smoothstep(0.22, 0.82, h));
    colVel = mix(colVel, velGold, ribbon * (0.22 + 0.18 * lamp));
    colVel = mix(colVel, velSepia, line * (0.14 + 0.22 * lamp));
    colVel += vec3(1.0, 0.96, 0.88) * sparkWave * 0.38;

    vec3 color = mix(colInk, colVel, clamp(u_theme, 0.0, 1.0));

    // Gentle right-side focus balance so left-side typography stays ultra-legible
    float textSafe = smoothstep(-0.65, 0.55, p.x);
    color = mix(color * (u_theme > 0.5 ? 1.02 : 0.78), color, 0.42 + 0.58 * textSafe);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function initLuminousFolio(canvas) {
  if (!canvas) return { setTheme() {}, destroy() {} };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });

  if (!gl) {
    return initCanvasFallback(canvas);
  }

  function compile(type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SRC);
  if (!vs || !fs) return initCanvasFallback(canvas);

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return initCanvasFallback(canvas);
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, "a_pos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "u_res");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uMouse = gl.getUniformLocation(program, "u_mouse");
  const uTheme = gl.getUniformLocation(program, "u_theme");
  const uSpark = gl.getUniformLocation(program, "u_spark");

  let targetTheme = document.documentElement.dataset.theme === "vellum" ? 1 : 0;
  let currentTheme = targetTheme;

  const mouse = { x: 0.68, y: 0.52, tx: 0.68, ty: 0.52 };
  const spark = { x: 0.5, y: 0.5, age: 9.0 };

  let rafId = 0;
  let visible = true;
  let pageVisible = !document.hidden;
  let lastNow = performance.now();
  let elapsed = 4.2; // Start on an aesthetically rich phase

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    if (reducedMotion) renderFrame(0);
  }

  function renderFrame(dt) {
    elapsed += dt;
    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 5.5);
    mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 5.5);
    currentTheme += (targetTheme - currentTheme) * Math.min(1, dt * 4.5);
    if (spark.age < 5.0) spark.age += dt;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, elapsed);
    gl.uniform2f(uMouse, mouse.x, 1.0 - mouse.y);
    gl.uniform1f(uTheme, currentTheme);
    gl.uniform3f(uSpark, spark.x, 1.0 - spark.y, spark.age);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function loop(now) {
    rafId = 0;
    if (!visible || !pageVisible) return;
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    renderFrame(dt);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function start() {
    if (reducedMotion) {
      renderFrame(0);
      return;
    }
    if (!rafId && visible && pageVisible) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  const heroSection = canvas.closest("section") || canvas;
  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) start();
      else stop();
    },
    { threshold: 0.02 }
  );
  observer.observe(heroSection);

  function onVisibilityChange() {
    pageVisible = !document.hidden;
    if (pageVisible && visible) start();
    else stop();
  }

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouse.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    mouse.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  }

  function onClick(e) {
    if (e.target.closest("a, button")) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    spark.x = (e.clientX - rect.left) / rect.width;
    spark.y = (e.clientY - rect.top) / rect.height;
    spark.age = 0.01;
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  heroSection.addEventListener("pointermove", onPointerMove, { passive: true });
  heroSection.addEventListener("click", onClick);

  resize();
  start();

  return {
    setTheme(isVellum) {
      targetTheme = isVellum ? 1.0 : 0.0;
      if (reducedMotion) {
        currentTheme = targetTheme;
        renderFrame(0);
      }
    },
    destroy() {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      heroSection.removeEventListener("pointermove", onPointerMove);
      heroSection.removeEventListener("click", onClick);
    },
  };
}

function initCanvasFallback(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { setTheme() {}, destroy() {} };
  let isVellum = document.documentElement.dataset.theme === "vellum";

  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    const { width: w, height: h } = canvas;

    const grad = ctx.createRadialGradient(w * 0.68, h * 0.45, w * 0.05, w * 0.55, h * 0.5, w * 0.75);
    if (isVellum) {
      grad.addColorStop(0, "rgba(196, 140, 62, 0.28)");
      grad.addColorStop(1, "#f5efe4");
    } else {
      grad.addColorStop(0, "rgba(232, 184, 109, 0.22)");
      grad.addColorStop(1, "#0b0a09");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  window.addEventListener("resize", draw, { passive: true });
  draw();

  return {
    setTheme(v) {
      isVellum = v;
      draw();
    },
    destroy() {
      window.removeEventListener("resize", draw);
    },
  };
}
