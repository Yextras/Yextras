// A few pixel embers drift up behind the hero wordmark, like sparks off a torch.
// Paused when the hero is off screen, the tab is hidden, or the light theme is on.
import { prefersReducedMotion } from "../dom.js";

export function startEmbers(host) {
  if (!host || prefersReducedMotion()) return;
  const canvas = document.createElement("canvas");
  canvas.className = "embers";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);
  const ctx = canvas.getContext("2d");
  const small = window.matchMedia("(max-width: 760px)").matches;
  const count = small ? 16 : 38;
  let w = 0;
  let h = 0;
  let visible = true;
  let frame = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const spawn = (anywhere) => ({
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : h + 10,
    size: Math.random() < 0.25 ? 4 : Math.random() < 0.6 ? 3 : 2,
    speed: 0.18 + Math.random() * 0.42,
    sway: Math.random() * Math.PI * 2,
    hot: Math.random() < 0.35,
    life: 0.35 + Math.random() * 0.65,
  });

  resize();
  const embers = Array.from({ length: count }, () => spawn(true));
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }).observe(host);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !frame) frame = requestAnimationFrame(draw);
  });

  function draw(time) {
    const root = document.documentElement;
    const active = visible && !document.hidden && root.dataset.route === "home" && root.dataset.theme !== "light";
    if (!active) {
      ctx.clearRect(0, 0, w, h);
      frame = 0;
      return;
    }
    ctx.clearRect(0, 0, w, h);
    for (const e of embers) {
      e.y -= e.speed;
      e.x += Math.sin(time / 1400 + e.sway) * 0.22;
      const fade = Math.min(1, e.y / (h * 0.7)) * e.life;
      if (e.y < -10 || fade <= 0.02) Object.assign(e, spawn(false));
      const flicker = 0.75 + Math.sin(time / 160 + e.sway * 7) * 0.25;
      ctx.fillStyle = e.hot ? `rgba(255, 196, 110, ${fade * flicker})` : `rgba(255, 128, 52, ${fade * flicker * 0.85})`;
      ctx.fillRect(Math.round(e.x), Math.round(e.y), e.size, e.size);
    }
    frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);

  // the route attribute changes without a resize, so wake up when home is shown again
  new MutationObserver(() => {
    if (!frame) frame = requestAnimationFrame(draw);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-route", "data-theme"] });
}
