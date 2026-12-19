// The hero wordmark builds block by block once, then blocks lift toward the pointer.
// Clicking it knocks the blocks out and rebuilds the word.
import { finePointer, prefersReducedMotion } from "../dom.js";

const BUILD_MS = 2100;
let built = false;
let building = false;

function svg() {
  return document.querySelector(".wordmark");
}

function playBuild() {
  const el = svg();
  if (!el) return;
  building = true;
  el.querySelectorAll(".wm-b").forEach((rect) => rect.style.removeProperty("transform"));
  el.classList.remove("is-building");
  void el.getBoundingClientRect(); // restart the CSS animations
  el.classList.add("is-building");
  setTimeout(() => {
    el.classList.remove("is-building");
    building = false;
  }, BUILD_MS);
}

export function buildWordmark() {
  if (built) return;
  built = true;
  const el = svg();
  if (!el) return;
  if (!prefersReducedMotion()) playBuild();
  el.classList.add("is-interactive");
  el.addEventListener("click", () => {
    if (!building && !prefersReducedMotion()) playBuild();
  });
  if (finePointer() && !prefersReducedMotion()) enableLift(el);
}

function enableLift(el) {
  const rects = [...el.querySelectorAll(".wm-b")];
  const centers = rects.map((r) => ({
    x: Number(r.getAttribute("x")) + Number(r.getAttribute("width")) / 2,
    y: Number(r.getAttribute("y")) + Number(r.getAttribute("height")) / 2,
  }));
  const lift = new Float32Array(rects.length);
  const goal = new Float32Array(rects.length);
  const radius = 26; // in SVG units, a block is 10
  let frame = 0;

  const loop = () => {
    let moving = false;
    for (let i = 0; i < rects.length; i++) {
      const next = lift[i] + (goal[i] - lift[i]) * 0.2;
      if (Math.abs(next - lift[i]) > 0.002) moving = true;
      lift[i] = next;
      if (!building) rects[i].style.transform = next > 0.01 ? `translateY(${(-next * 5).toFixed(2)}px)` : "";
    }
    frame = moving ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => {
    if (!frame) frame = requestAnimationFrame(loop);
  };

  el.addEventListener("pointermove", (event) => {
    const matrix = el.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    for (let i = 0; i < centers.length; i++) {
      const d = Math.hypot(centers[i].x - point.x, centers[i].y - point.y);
      goal[i] = Math.max(0, 1 - d / radius) ** 1.5;
    }
    kick();
  });
  el.addEventListener("pointerleave", () => {
    goal.fill(0);
    kick();
  });
}
