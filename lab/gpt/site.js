const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const figure = document.querySelector(".process-figure");
const steps = [...document.querySelectorAll(".steps li")];
let readingFrame = 0;

function updateReading() {
  readingFrame = 0;
  if (reduced.matches || document.hidden) return;
  const span = root.scrollHeight - innerHeight;
  root.style.setProperty("--progress", Math.max(0, Math.min(1, scrollY / (span || 1))).toFixed(4));
  const line = innerHeight * .57;
  let step = 0;
  for (const [index, item] of steps.entries()) {
    if (item.getBoundingClientRect().top <= line) step = index;
  }
  if (figure.dataset.step !== String(step)) figure.dataset.step = String(step);
}

function scheduleReading() {
  if (!readingFrame && !reduced.matches && !document.hidden) {
    readingFrame = requestAnimationFrame(updateReading);
  }
}

addEventListener("scroll", scheduleReading, { passive: true });
addEventListener("resize", scheduleReading);
addEventListener("pageshow", scheduleReading);
document.addEventListener("visibilitychange", scheduleReading);
reduced.addEventListener("change", () => {
  if (reduced.matches) figure.dataset.step = "0";
  else scheduleReading();
});
scheduleReading();

const plate = document.querySelector(".optical");
const canvas = plate.querySelector("canvas");
const turn = document.querySelector(".turn");
const context = canvas.getContext("2d");
if (context) illuminate(context);

function illuminate(ctx) {
  const W = 840;
  const H = 670;
  const tau = Math.PI * 2;
  const fine = matchMedia("(pointer: fine) and (hover: hover)");
  const pointer = { x: 0, y: 0, aimX: 0, aimY: 0, active: false };
  let width = 0;
  let height = 0;
  let visible = false;
  let frame = 0;
  let last = null;
  let time = 0;
  let flipped = false;
  let position = 0;
  let glow;
  const specks = Array.from({ length: 65 }, (_, i) => [
    (i * .61803398875) % 1,
    (i * .41421356237) % 1,
    (i * .73205080757) % 1,
  ]);

  function point(u, v, angle, level = 0) {
    const s = Math.sin(angle);
    const c = Math.cos(angle);
    const edge = Math.sin(u * Math.PI * .93);
    const lift = Math.max(0, s);
    return [
      457 - 73 * v + (306 - 30 * v) * u * c + 15 * u * (v - .5) * lift + pointer.x * (6 + 7 * u * lift),
      246 + 267 * v + level + (27 - 46 * c) * u * u - (54 - 16 * v) * edge
        - (163 + 35 * (1 - v)) * lift * u + 10 * Math.sin(tau * (v * .38 + u * .19)) * u * lift
        + pointer.y * (5 + 8 * u * lift),
    ];
  }

  function curve(getPoint, count, first = false) {
    for (let i = 0; i <= count; i++) {
      const [x, y] = getPoint(i / count);
      if (first && i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
  }

  function outline(angle, level) {
    ctx.beginPath();
    curve(u => point(u, 0, angle, level), 18, true);
    curve(v => point(1, v, angle, level), 10);
    curve(u => point(1 - u, 1, angle, level), 18);
    ctx.closePath();
  }

  function sheet(angle, level, active) {
    const [x, y] = point(.53, .05, angle, level);
    const [endX, endY] = point(.55, .98, angle, level);
    const fill = ctx.createLinearGradient(x, y, endX, endY);
    fill.addColorStop(0, active ? "#b1ccffcd" : "#344e99e9");
    fill.addColorStop(.34, active ? "#647ff1d9" : "#243a77eb");
    fill.addColorStop(1, active ? "#254d9ad9" : "#101e4cfa");
    outline(angle, level);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = active ? "#d2eaff" : "#95b0ff";
    ctx.lineWidth = active ? 1.65 : 1.18;
    ctx.stroke();

    ctx.beginPath();
    for (let i = 1; i < 13; i++) {
      curve(u => point(u, i / 13, angle, level), 15, true);
    }
    for (let i = 1; i < 9; i++) {
      curve(v => point(i / 9, v, angle, level), 9, true);
    }
    ctx.strokeStyle = active ? "#d4e8ff56" : "#abc5ff32";
    ctx.lineWidth = .8;
    ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const v = .17 + i * .059;
      const stop = i === 2 || i === 7 || i === 11 ? .49 + (i % 3) * .05 : .83 + (i % 3) * .026;
      curve(u => point(.17 + u * .21, v, angle, level), 6, true);
      curve(u => point(.42 + u * (stop - .42), v, angle, level), 9, true);
    }
    ctx.strokeStyle = active ? "#e4f5ffad" : "#b5caff75";
    ctx.lineWidth = active ? 1.35 : 1.1;
    ctx.stroke();
  }

  function draw() {
    if (!width || !height) return;
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const ambient = .5 + .5 * Math.sin(time * 1.45);
    const eased = position * position * (3 - 2 * position);
    const angle = .78 + eased * 1.65 + Math.sin(time * 1.18) * .082 + pointer.x * .095;

    ctx.save();
    ctx.translate(421, 426);
    ctx.scale(1.13, .52);
    ctx.fillStyle = glow;
    ctx.fillRect(-365, -365, 730, 730);
    ctx.restore();

    ctx.globalCompositeOperation = "lighter";
    for (const [a, b, c] of specks) {
      const azimuth = tau * a + time * (.07 + c * .15);
      const radius = 106 + b * 256;
      const x = 428 + Math.cos(azimuth) * radius + pointer.x * (6 + c * 15);
      const y = 324 + Math.sin(azimuth) * radius * .71 + Math.sin(time * .8 + a * 17) * 11 + pointer.y * 9;
      const alpha = (.18 + c * .48) * (.74 + Math.sin(time * 1.9 + a * 25) * .26);
      ctx.fillStyle = c > .91 ? `rgba(255,159,135,${alpha})` : `rgba(155,193,255,${alpha})`;
      const size = .65 + b * 1.65;
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalCompositeOperation = "source-over";

    for (let layer = 4; layer >= 1; layer--) {
      for (const direction of [0, Math.PI]) {
        outline(direction, layer * 5.5);
        if (layer === 4) {
          ctx.fillStyle = "#101f4d";
          ctx.fill();
        }
        ctx.strokeStyle = layer === 4 ? "#89a4fcab" : "#8ca6fb60";
        ctx.lineWidth = layer === 4 ? 1.3 : 1;
        ctx.stroke();
      }
    }
    sheet(0, 0, false);
    sheet(Math.PI, 0, false);

    outline(angle, 0);
    ctx.strokeStyle = `rgba(113,152,255,${.14 + ambient * .055})`;
    for (const spread of [22, 12, 6]) {
      ctx.lineWidth = spread;
      ctx.stroke();
    }
    sheet(angle, 0, true);

    const [backX, backY] = point(0, 0, 0);
    const [frontX, frontY] = point(0, 1, 0);
    ctx.beginPath();
    ctx.moveTo(backX, backY);
    ctx.lineTo(frontX, frontY);
    ctx.strokeStyle = "#98bdff40";
    ctx.lineWidth = 8 + ambient * 3;
    ctx.stroke();
    ctx.strokeStyle = "#d9f4ff";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(backX, backY, 3.3, 0, tau);
    ctx.fillStyle = "#ffa58a";
    ctx.fill();

    const travel = (time * .24 + .1) % 1;
    const [sparkX, sparkY] = point(.08 + .84 * travel, .26 + .065 * Math.sin(time), angle);
    ctx.globalCompositeOperation = "lighter";
    const halo = ctx.createRadialGradient(sparkX, sparkY, 0, sparkX, sparkY, 25);
    halo.addColorStop(0, "#d3eafff2");
    halo.addColorStop(.15, "#97d1ff80");
    halo.addColorStop(1, "#5279ff00");
    ctx.fillStyle = halo;
    ctx.fillRect(sparkX - 25, sparkY - 25, 50, 50);

    const energy = Math.sin(position * Math.PI);
    if (energy > .02) {
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 13; i++) {
        const v = .12 + specks[i][0] * .7;
        const u = .64 + specks[i][1] * .46;
        const direction = flipped ? -1 : 1;
        ctx.beginPath();
        curve(t => point(u, v, angle + direction * (.08 + .15 * t) * (1 + specks[i][2])), 6, true);
        ctx.strokeStyle = `rgba(164,209,255,${energy * (.23 + specks[i][1] * .38)})`;
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = "source-over";

    if (pointer.active) {
      const x = (pointer.aimX + 1) * .5 * W;
      const y = (pointer.aimY + 1) * .5 * H;
      ctx.beginPath();
      ctx.arc(x, y, 11, 0, tau);
      ctx.moveTo(x - 16, y);
      ctx.lineTo(x - 7, y);
      ctx.moveTo(x + 7, y);
      ctx.lineTo(x + 16, y);
      ctx.moveTo(x, y - 16);
      ctx.lineTo(x, y - 7);
      ctx.moveTo(x, y + 7);
      ctx.lineTo(x, y + 16);
      ctx.strokeStyle = "#ffc8acaa";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function tick(now) {
    frame = 0;
    if (!visible || document.hidden || reduced.matches) return;
    const delta = last === null ? 0 : Math.min(.048, (now - last) / 1000);
    last = now;
    time += delta;
    const smoothing = 1 - Math.exp(-delta * 6);
    pointer.x += (pointer.aimX - pointer.x) * smoothing;
    pointer.y += (pointer.aimY - pointer.y) * smoothing;
    position = Math.max(0, Math.min(1, position + delta * (flipped ? 1 : -1) / 1.05));
    draw();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    const allowed = !reduced.matches;
    turn.hidden = !allowed;
    if (allowed) {
      if (!plate.hasAttribute("data-live")) resize();
    } else {
      plate.removeAttribute("data-live");
      pointer.active = false;
      pointer.aimX = pointer.aimY = pointer.x = pointer.y = 0;
    }
    if (!allowed || !visible || document.hidden) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = null;
    } else if (!frame) {
      frame = requestAnimationFrame(tick);
    }
  }

  function resize() {
    if (reduced.matches) return;
    const rect = plate.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 365);
    glow.addColorStop(0, "#637eff80");
    glow.addColorStop(.47, "#466be954");
    glow.addColorStop(1, "#3e61e600");
    draw();
    plate.setAttribute("data-live", "");
  }

  turn.addEventListener("click", () => {
    flipped = !flipped;
    turn.setAttribute("aria-pressed", String(flipped));
  });
  plate.addEventListener("pointermove", event => {
    if (!fine.matches || reduced.matches || event.pointerType !== "mouse") return;
    const rect = plate.getBoundingClientRect();
    pointer.aimX = (event.clientX - rect.left) / rect.width * 2 - 1;
    pointer.aimY = (event.clientY - rect.top) / rect.height * 2 - 1;
    pointer.active = true;
  });
  plate.addEventListener("pointerleave", () => {
    pointer.aimX = pointer.aimY = 0;
    pointer.active = false;
  });
  new ResizeObserver(resize).observe(plate);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(plate);
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  sync();
}
