// Decodes text from random glyphs into the real words, left to right.
// Screen readers get the real text the whole time through a visually hidden copy.
import { escapeHtml, prefersReducedMotion } from "../dom.js";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&@*+=?";
const running = new WeakMap();

export function scramble(el, { duration = 650, delay = 0 } = {}) {
  if (!el || prefersReducedMotion()) return Promise.resolve();
  const text = running.get(el)?.text ?? el.textContent;
  running.get(el)?.cancel();

  return new Promise((resolve) => {
    const chars = [...text];
    // each character settles at its own moment, with a little jitter so it feels organic
    const settleAt = chars.map((_, i) => (i / Math.max(1, chars.length - 1)) * 0.7 + Math.random() * 0.3);
    let frame = 0;
    let lastSwap = 0;
    let start = 0;
    let cancelled = false;

    el.innerHTML = `<span class="sr-only">${escapeHtml(text)}</span><span aria-hidden="true" class="scramble"></span>`;
    const out = el.lastElementChild;

    const finish = () => {
      cancelAnimationFrame(frame);
      el.textContent = text;
      running.delete(el);
      resolve();
    };

    const tick = (now) => {
      if (cancelled) return;
      start ||= now + delay;
      const t = (now - start) / duration;
      if (t >= 1) return finish();
      if (t < 0 || now - lastSwap < 45) {
        frame = requestAnimationFrame(tick);
        return;
      }
      lastSwap = now;
      out.innerHTML = chars
        .map((ch, i) => {
          if (ch === " " || t >= settleAt[i]) return escapeHtml(ch);
          return `<span class="scramble-glyph">${GLYPHS[Math.floor(Math.random() * GLYPHS.length)]}</span>`;
        })
        .join("");
      frame = requestAnimationFrame(tick);
    };

    running.set(el, {
      text,
      cancel: () => {
        cancelled = true;
        finish();
      },
    });
    frame = requestAnimationFrame(tick);
  });
}
