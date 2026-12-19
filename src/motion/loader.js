// First-visit intro: HUD brackets, a block progress bar and a percent counter that
// waits for the fonts, then wipes upward to reveal the page.
import { INTRO_KEY } from "../config.js";
import { $, prefersReducedMotion, wait } from "../dom.js";

let resolveIntro;
export const introDone = new Promise((resolve) => {
  resolveIntro = resolve;
});

export function loaderMarkup() {
  return `
    <div class="loader" id="loader" aria-hidden="true">
      <div class="loader-frame">
        <div class="loader-count"><span class="loader-num" id="loader-num">0</span><small>%</small></div>
        <div class="loader-cells">${"<i></i>".repeat(10)}</div>
        <p class="loader-label">Loading chunks</p>
      </div>
    </div>`;
}

function seenThisSession() {
  try {
    if (sessionStorage.getItem(INTRO_KEY)) return true;
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // storage blocked: show the intro, it's harmless
  }
  return false;
}

export async function runIntro() {
  const loader = $("loader");
  if (!loader || prefersReducedMotion() || seenThisSession()) {
    loader?.remove();
    resolveIntro();
    return;
  }

  const num = $("loader-num");
  const cells = [...loader.querySelectorAll(".loader-cells i")];
  const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), wait(1600)]);
  let fontsLoaded = false;
  fontsReady.then(() => {
    fontsLoaded = true;
  });

  // count to 100 over ~1.1s, holding at 90 until the fonts are in
  await new Promise((resolve) => {
    const start = performance.now();
    const tick = (now) => {
      const linear = Math.min(1, (now - start) / 1100);
      const eased = 1 - (1 - linear) ** 2;
      const value = Math.round(eased * (fontsLoaded ? 100 : 90));
      num.textContent = String(value);
      cells.forEach((cell, i) => cell.classList.toggle("on", value >= (i + 1) * 10));
      if (linear >= 1 && fontsLoaded) return resolve();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  await wait(160);
  loader.classList.add("is-leaving");
  await wait(320);
  resolveIntro(); // the page starts building while the loader is still wiping away
  await wait(480);
  loader.remove();
}
