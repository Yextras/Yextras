// Desktop pointer effects: a warm torch light that follows the pointer, and HUD brackets
// that fly to and lock around whatever you can click. The native cursor stays visible.
import { finePointer, prefersReducedMotion } from "../dom.js";

const TARGETS = 'a[href], button:not(:disabled), [role="tab"], summary, input:not(:disabled), .uuid-btn, .cube-scene, .wordmark';
const PAD = 7;

export function startPointerEffects() {
  if (!finePointer()) return;
  const torch = document.getElementById("torch");
  const reticle = document.createElement("div");
  reticle.className = "reticle";
  reticle.setAttribute("aria-hidden", "true");
  document.body.append(reticle);

  let px = -100;
  let py = -100;
  let target = null;
  let frame = 0;
  // current and goal box for the brackets
  const box = { x: 0, y: 0, w: 0, h: 0 };
  const goal = { x: 0, y: 0, w: 0, h: 0 };
  const reduce = prefersReducedMotion();

  const aimAt = () => {
    if (target && target.isConnected && !document.querySelector("dialog[open]")) {
      const r = target.getBoundingClientRect();
      if (r.width && r.height) {
        goal.x = r.left - PAD;
        goal.y = r.top - PAD;
        goal.w = r.width + PAD * 2;
        goal.h = r.height + PAD * 2;
        return true;
      }
    }
    // no target: collapse into the pointer
    goal.x = px - 6;
    goal.y = py - 6;
    goal.w = 12;
    goal.h = 12;
    return false;
  };

  const loop = () => {
    const locked = aimAt();
    const k = reduce ? 1 : 0.24;
    let moving = false;
    for (const key of ["x", "y", "w", "h"]) {
      const next = box[key] + (goal[key] - box[key]) * k;
      if (Math.abs(next - box[key]) > 0.1) moving = true;
      box[key] = next;
    }
    reticle.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
    reticle.style.width = `${box.w}px`;
    reticle.style.height = `${box.h}px`;
    reticle.classList.toggle("is-locked", locked);
    if (torch) {
      torch.style.setProperty("--tx", `${px}px`);
      torch.style.setProperty("--ty", `${py}px`);
    }
    // keep running while locked, since the target can move (scroll, magnetic buttons)
    frame = moving || locked ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => {
    if (!frame) frame = requestAnimationFrame(loop);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      px = event.clientX;
      py = event.clientY;
      torch?.classList.add("is-lit");
      kick();
    },
    { passive: true },
  );
  document.addEventListener("pointerover", (event) => {
    if (event.pointerType !== "mouse") return;
    const next = event.target.closest?.(TARGETS) || null;
    if (next !== target) {
      if (!target && next) {
        // start the brackets from the pointer so they visibly fly out to the target
        box.x = px - 6;
        box.y = py - 6;
        box.w = 12;
        box.h = 12;
      }
      target = next;
      kick();
    }
  });
  document.documentElement.addEventListener("pointerleave", () => {
    target = null;
    torch?.classList.remove("is-lit");
    kick();
  });
  window.addEventListener("scroll", kick, { passive: true });
}
