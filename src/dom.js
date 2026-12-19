// Small DOM helpers shared by every module.

export const $ = (id) => document.getElementById(id);
export const val = (id) => $(id)?.value?.trim() || "";
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
export const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
export const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));

export function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
