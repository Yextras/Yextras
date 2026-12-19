// A real CSS 3D grass block. Textures are 16x16 pixel art painted on a canvas at load,
// from a seeded random so the block looks the same every visit.
import { finePointer, prefersReducedMotion } from "../dom.js";

const GREENS = ["#5FAE3C", "#539F33", "#6CBF47", "#4A9230", "#76C94F", "#58A637"];
const DIRT = ["#8B5B36", "#7A4F2E", "#9A6842", "#6C4527", "#835532", "#94603A"];

function paint(kind, seed) {
  let s = seed;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const g = canvas.getContext("2d");
  const drips = Array.from({ length: 16 }, () => 3 + Math.floor(rand() * 3) - (rand() < 0.3 ? 1 : 0));
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      let color;
      if (kind === "top") color = pick(GREENS);
      else if (kind === "bottom") color = pick(DIRT);
      else color = y < drips[x] ? pick(GREENS) : pick(DIRT);
      g.fillStyle = color;
      g.fillRect(x, y, 1, 1);
    }
  }
  return canvas.toDataURL();
}

export function cubeMarkup() {
  return `
    <div class="cube-scene" id="cube-scene" aria-hidden="true">
      <div class="cube-float">
        <div class="cube" id="cube">
          <i class="face top"></i><i class="face bottom"></i><i class="face front"></i>
          <i class="face back"></i><i class="face left"></i><i class="face right"></i>
        </div>
      </div>
      <div class="cube-shadow"></div>
    </div>`;
}

export function mountCube() {
  const scene = document.getElementById("cube-scene");
  const cube = document.getElementById("cube");
  if (!scene || !cube) return;
  scene.style.setProperty("--tex-top", `url(${paint("top", 5)})`);
  scene.style.setProperty("--tex-side", `url(${paint("side", 9)})`);
  scene.style.setProperty("--tex-bottom", `url(${paint("bottom", 21)})`);
  if (prefersReducedMotion()) return;

  const base = { rx: -26, ry: 45 };
  const now = { ...base };
  const goal = { ...base };
  let spin = 0; // whole turns added by clicks
  let frame = 0;

  const loop = () => {
    now.rx += (goal.rx - now.rx) * 0.09;
    now.ry += (goal.ry - now.ry) * 0.09;
    cube.style.setProperty("--rx", `${now.rx.toFixed(2)}deg`);
    cube.style.setProperty("--ry", `${now.ry.toFixed(2)}deg`);
    const settled = Math.abs(goal.rx - now.rx) < 0.05 && Math.abs(goal.ry - now.ry) < 0.05;
    frame = settled ? 0 : requestAnimationFrame(loop);
  };
  const kick = () => {
    if (!frame) frame = requestAnimationFrame(loop);
  };
  const clampUnit = (n) => Math.max(-1, Math.min(1, n));

  // the block turns to follow the pointer anywhere over its tile
  const tile = scene.closest(".card") || scene;
  if (finePointer()) {
    tile.addEventListener("pointermove", (event) => {
      const rect = scene.getBoundingClientRect();
      const nx = (event.clientX - (rect.left + rect.width / 2)) / (tile.clientWidth / 2);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / (tile.clientHeight / 2);
      goal.ry = base.ry + spin + clampUnit(nx) * 38;
      goal.rx = base.rx - clampUnit(ny) * 16;
      kick();
    });
    tile.addEventListener("pointerleave", () => {
      goal.rx = base.rx;
      goal.ry = base.ry + spin;
      kick();
    });
  }
  // a click (or tap) spins it a full turn
  scene.addEventListener("click", () => {
    spin += 360;
    goal.ry += 360;
    kick();
  });
}
