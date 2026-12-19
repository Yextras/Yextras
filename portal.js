// Yextras portal entry point. index.html loads this file; the app lives in src/ and styles/.
// Native ES modules, no build step, so GitHub Pages serves the repo as-is.
//
//   src/config.js      URLs, server address, routes
//   src/supabase.js    lazy Supabase client
//   src/account.js     session, sign in/up, profile, ban states
//   src/auth-callback.js  links from Supabase emails (confirm sign-up)
//   src/admin.js       staff moderation
//   src/router.js      hash routes and page transitions
//   src/ui.js          notices, toasts, busy buttons, copy, ban dialog
//   src/motion/        intro, block wipe, reticle, wordmark, 3D block, embers, magnetic buttons
//   src/views/         markup for each page

import { refreshSessionAndProfile, signOutAllSessions, wireAccount } from "./src/account.js";
import { finishAuthCallback, takeAuthCallback } from "./src/auth-callback.js";
import { loadProfilesTable, setUserBan, updateBanReason, wireAdmin } from "./src/admin.js";
import { NOCLIP_DISCORD_URL } from "./src/config.js";
import { prefersReducedMotion } from "./src/dom.js";
import { mountCube } from "./src/motion/cube.js";
import { startPointerEffects } from "./src/motion/cursor.js";
import { startEmbers } from "./src/motion/embers.js";
import { runIntro } from "./src/motion/loader.js";
import { startMagnetic } from "./src/motion/magnetic.js";
import { routeFromHash, setYextrasRoute, wireRouter } from "./src/router.js";
import { getClient, supabase } from "./src/supabase.js";
import { applyTheme, loadSavedTheme, wireTheme } from "./src/theme.js";
import { copyServerIp } from "./src/ui.js";
import { wireMinecraft } from "./src/views/minecraft.js";
import { renderShell } from "./src/views/shell.js";

export { supabase, refreshSessionAndProfile, loadProfilesTable, setUserBan, updateBanReason, signOutAllSessions, setYextrasRoute };

loadSavedTheme();
const authCallback = takeAuthCallback(); // before the router replaces the hash
const firstRoute = routeFromHash();
if (firstRoute === "home" && !prefersReducedMotion()) document.documentElement.classList.add("intro-pending");

renderShell();
applyTheme(document.documentElement.dataset.theme, { persist: false }); // sync the theme buttons
// An email link opened in a tab that already has the site: catch it before the router's listeners.
const catchAuthCallback = () => {
  const callback = takeAuthCallback();
  if (callback) finishAuthCallback(callback);
};
window.addEventListener("popstate", catchAuthCallback);
window.addEventListener("hashchange", catchAuthCallback);
wireRouter();
wireAccount();
wireAdmin();
wireTheme();
wireMinecraft();
document.querySelectorAll("[data-copy-ip]").forEach((btn) => btn.addEventListener("click", () => copyServerIp(btn)));

setYextrasRoute(firstRoute);
mountCube();
startEmbers(document.querySelector(".hero"));
startPointerEffects();
startMagnetic();
runIntro();

getClient()
  .then((client) => {
    // Deferred so Supabase's auth lock is released before we query again.
    client.auth.onAuthStateChange(() => {
      setTimeout(refreshSessionAndProfile, 0);
    });
  })
  .catch(() => {
    // refreshSessionAndProfile below reports the failure in the Account card
  });
if (authCallback) finishAuthCallback(authCallback);
else refreshSessionAndProfile();

globalThis.YextrasPortal = {
  get supabase() {
    return supabase;
  },
  refreshSessionAndProfile,
  loadProfilesTable,
  setUserBan,
  updateBanReason,
  signOutAllSessions,
  setYextrasRoute,
  NOCLIP_DISCORD_URL,
};
