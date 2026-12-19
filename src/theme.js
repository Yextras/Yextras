// Dark is the default. Only an explicit choice is saved, so the default can change later.
import { THEME_KEY } from "./config.js";
import { $ } from "./dom.js";

export function applyTheme(theme, { persist = true } = {}) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#EBEBE8" : "#0C0B0A");
  $("theme-dark-btn")?.setAttribute("aria-pressed", String(next === "dark"));
  $("theme-light-btn")?.setAttribute("aria-pressed", String(next === "light"));
  if (!persist) return;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // storage can be blocked, the theme just won't be remembered
  }
}

export function loadSavedTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {
    saved = null;
  }
  applyTheme(saved === "light" ? "light" : "dark", { persist: false });
}

export function wireTheme() {
  $("theme-light-btn")?.addEventListener("click", () => applyTheme("light"));
  $("theme-dark-btn")?.addEventListener("click", () => applyTheme("dark"));
}
