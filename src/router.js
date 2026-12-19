// Hash routes (#/home, #/minecraft ...). Clicks add history entries so Back works,
// and page changes play the block wipe unless reduced motion is on.
import { ROUTE_TITLES, ROUTES } from "./config.js";
import { nextFrame, prefersReducedMotion } from "./dom.js";
import { introDone } from "./motion/loader.js";
import { scramble } from "./motion/scramble.js";
import { coverScreen, revealScreen } from "./motion/wipe.js";
import { buildWordmark } from "./motion/wordmark.js";

let currentRoute = null;
let transitioning = false;
let queued = null;
let heroRevealed = false;

export const routeFromHash = () => {
  const name = window.location.hash.replace("#/", "");
  return ROUTES.includes(name) ? name : "home";
};

const valid = (route) => (ROUTES.includes(route) ? route : "home");

// The first time Home is shown: build the wordmark and bring the hero in.
function onHomeShown() {
  introDone.then(() => {
    buildWordmark();
    if (heroRevealed || prefersReducedMotion()) {
      document.documentElement.classList.remove("intro-pending");
      return;
    }
    heroRevealed = true;
    const page = document.querySelector('[data-page="home"]');
    page?.classList.add("is-revealing");
    document.documentElement.classList.remove("intro-pending");
    setTimeout(() => page?.classList.remove("is-revealing"), 2200);
  });
}

export function setYextrasRoute(route = "home", { focus = false } = {}) {
  const target = valid(route);
  const changed = currentRoute !== null && currentRoute !== target;

  document.querySelectorAll("[data-page]").forEach((page) => {
    page.classList.toggle("hidden", page.dataset.page !== target);
  });
  document.querySelectorAll(".nav [data-route]").forEach((btn) => {
    if (btn.dataset.route === target) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });

  document.documentElement.dataset.route = target;
  document.title = ROUTE_TITLES[target];
  const hash = `#/${target}`;
  if (window.location.hash !== hash) history.replaceState(null, "", hash);
  if (target === "home") onHomeShown();

  if (changed) {
    window.scrollTo(0, 0);
    if (focus) document.querySelector(`[data-page="${target}"] [tabindex="-1"]`)?.focus({ preventScroll: true });
  }
  currentRoute = target;
}

async function transitionTo(route, { push }) {
  const target = valid(route);
  if (transitioning) {
    queued = { route: target, push };
    return;
  }
  if (push) {
    const hash = `#/${target}`;
    if (window.location.hash !== hash) history.pushState(null, "", hash);
  }
  if (target === currentRoute) {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }
  if (prefersReducedMotion()) {
    setYextrasRoute(target, { focus: true });
    return;
  }

  transitioning = true;
  try {
    await coverScreen(target);
    setYextrasRoute(target, { focus: true });
    await nextFrame();
    const title = document.querySelector(`[data-page="${target}"] .title-xl`);
    if (target === "noclip") {
      title?.classList.add("is-glitching");
      setTimeout(() => title?.classList.remove("is-glitching"), 800);
    } else if (title) {
      scramble(title, { duration: 700, delay: 140 });
    }
    await revealScreen(target);
  } finally {
    transitioning = false;
  }
  if (queued) {
    const next = queued;
    queued = null;
    transitionTo(next.route, next);
  }
}

export const navigate = (route) => transitionTo(route, { push: true });

export function wireRouter() {
  document.querySelectorAll("[data-route]").forEach((el) => {
    el.addEventListener("click", () => navigate(el.dataset.route));
  });
  // Back/Forward and hand-edited hashes
  window.addEventListener("popstate", () => transitionTo(routeFromHash(), { push: false }));
  window.addEventListener("hashchange", () => transitionTo(routeFromHash(), { push: false }));
}
