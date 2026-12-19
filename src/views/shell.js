// The app frame: intro loader, header and navigation, page slots, ban dialog and toasts.
import { MAIN_DISCORD_URL } from "../config.js";
import { loaderMarkup } from "../motion/loader.js";
import { brandMarkSvg, icon } from "../pixel.js";
import { homeView } from "./home.js";
import { minecraftView } from "./minecraft.js";
import { noclipView } from "./noclip.js";
import { settingsView } from "./settings.js";
import { NEW_TAB } from "./shared.js";
import { socialView } from "./social.js";

const NAV = [
  ["home", "home", "Home"],
  ["minecraft", "block", "Minecraft"],
  ["social", "chat", "Social"],
  ["noclip", "ghost", "NoClip"],
  ["settings", "gear", "Settings"],
];

export function renderShell() {
  (document.getElementById("app") || document.body).innerHTML = `
    ${loaderMarkup()}
    <a class="skip" href="#main">Skip to content</a>
    <div class="torch" id="torch" aria-hidden="true"></div>
    <div class="app">
      <header class="topbar">
        <div class="topbar-inner">
          <button type="button" class="brand" data-route="home" aria-label="Yextras home">${brandMarkSvg()}<span>Yextras</span></button>
          <nav class="nav" aria-label="Pages">
            ${NAV.map(([route, glyph, label]) => `<button type="button" class="nav-item" data-route="${route}">${icon(glyph)}<span>${label}</span></button>`).join("\n            ")}
          </nav>
          <button type="button" class="chip" data-route="settings" id="account-chip" aria-label="Account settings">
            <span class="chip-avatar">${icon("user")}</span>
            <span class="chip-text"><span class="chip-name" id="chip-name">Guest</span><span class="chip-role" id="chip-role">Sign in</span></span>
          </button>
        </div>
      </header>

      <main class="main" id="main">
        <div class="notice ban-banner hidden" id="ban-banner" role="status">
          ${icon("barrier")}
          <div><p class="notice-title">This account is banned.</p><p class="notice-body" id="ban-banner-reason"></p></div>
          <button type="button" class="btn btn-quiet" id="ban-details-btn">Details</button>
        </div>
        ${homeView()}
        ${minecraftView()}
        ${socialView()}
        ${noclipView()}
        ${settingsView()}
      </main>
    </div>

    <dialog class="modal" id="ban-dialog" aria-labelledby="ban-dialog-title" aria-describedby="ban-dialog-body">
      <div class="card modal-panel">
        <button type="button" class="modal-close" id="ban-close-btn" aria-label="Close">${icon("close")}</button>
        ${icon("barrier", "modal-icon")}
        <h2 class="title-l" id="ban-dialog-title">This account is banned</h2>
        <div class="reason"><span class="reason-label">Reason</span><p id="ban-dialog-reason">No reason was given.</p></div>
        <p class="sub" id="ban-dialog-body">A moderator banned this account. If you think it's a mistake, ask the staff in the Yextras Discord.</p>
        <div class="actions">
          <a class="btn btn-primary" href="${MAIN_DISCORD_URL}" target="_blank" rel="noopener noreferrer">${icon("chat")}<span>Ask staff on Discord</span>${NEW_TAB}</a>
          <button type="button" class="btn" id="ban-signout-btn">Sign out</button>
        </div>
      </div>
    </dialog>

    <div class="toasts" id="toasts" role="status" aria-live="polite"></div>
  `;
}
