// Primary buttons lean a little toward the pointer, then spring back.
import { finePointer, prefersReducedMotion } from "../dom.js";

export function startMagnetic(root = document) {
  if (!finePointer() || prefersReducedMotion()) return;
  root.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const r = el.getBoundingClientRect();
      const dx = (event.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (event.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.transition = "transform 0.12s ease-out";
      el.style.transform = `translate(${(dx * 7).toFixed(1)}px, ${(dy * 5).toFixed(1)}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transition = "transform 0.5s cubic-bezier(0.2, 0.9, 0.25, 1.4)";
      el.style.transform = "";
    });
  });
}
