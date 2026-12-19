// Route change transition: a grid of blocks is placed over the screen, the page swaps
// underneath, then the blocks break away in the same diagonal order.
import { clamp } from "../dom.js";

let canvas = null;
let ctx = null;

const easeOut = (t) => 1 - (1 - t) ** 3;

function toRgb(color) {
  const hex = color.trim().replace("#", "");
  if (/^[0-9a-f]{6}$/i.test(hex)) return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return [23, 21, 20];
}
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement("canvas");
  canvas.className = "wipe";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  ctx = canvas.getContext("2d");
}

function paletteFor(route) {
  if (route === "noclip") return { fill: toRgb("#16140B"), glow: toRgb("#E4D68C"), hi: "rgba(244, 236, 180, 0.14)", lo: "rgba(0, 0, 0, 0.35)" };
  const css = getComputedStyle(document.documentElement);
  const read = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
  const light = document.documentElement.dataset.theme === "light";
  return {
    fill: toRgb(read("--slab", "#171514")),
    glow: toRgb(read("--torch", "#FFB547")),
    hi: light ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 214, 140, 0.12)",
    lo: light ? "rgba(20, 30, 60, 0.12)" : "rgba(0, 0, 0, 0.35)",
  };
}

function run(mode, route, duration) {
  ensureCanvas();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cell = Math.round(clamp(w / 14, 56, 96));
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const pal = paletteFor(route);
  const spread = 0.55; // share of the duration spent staggering across the grid
  const cellTime = duration * (1 - spread);
  const span = Math.max(1, cols + rows - 2);
  const bevel = Math.max(2, Math.round(cell * 0.05));

  canvas.classList.add("is-active");
  return new Promise((resolve) => {
    const start = performance.now();
    const frame = (now) => {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const delay = ((c + r) / span) * spread * duration;
          const local = easeOut(clamp((t - delay) / cellTime));
          const s = mode === "cover" ? local : 1 - local;
          if (s <= 0.001) continue;
          const size = (cell + 1) * s;
          const x = c * cell + (cell - size) / 2;
          const y = r * cell + (cell - size) / 2;
          // the leading edge of the wave burns torch-hot, then cools to stone as each block lands
          const heat = mode === "cover" ? 1 - local : local;
          ctx.fillStyle = mix(pal.fill, pal.glow, heat ** 1.6);
          ctx.fillRect(x, y, size, size);
          if (size > bevel * 3) {
            ctx.fillStyle = pal.hi;
            ctx.fillRect(x, y, size, bevel);
            ctx.fillRect(x, y, bevel, size);
            ctx.fillStyle = pal.lo;
            ctx.fillRect(x, y + size - bevel, size, bevel);
            ctx.fillRect(x + size - bevel, y, bevel, size);
          }
        }
      }
      if (t < duration) {
        requestAnimationFrame(frame);
        return;
      }
      if (mode === "reveal") {
        ctx.clearRect(0, 0, w, h);
        canvas.classList.remove("is-active");
      }
      resolve();
    };
    requestAnimationFrame(frame);
  });
}

export const coverScreen = (route) => run("cover", route, 420);
export const revealScreen = (route) => run("reveal", route, 520);
