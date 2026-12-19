// Social: Discord and YouTube.
import { MAIN_DISCORD_URL, SERVER_IP, YOUTUBE_URL } from "../config.js";
import { escapeHtml } from "../dom.js";
import { icon } from "../pixel.js";
import { NEW_TAB } from "./shared.js";

const ipText = escapeHtml(SERVER_IP);

export function socialView() {
  return `
    <section class="page" data-page="social" aria-labelledby="social-title">
      <header class="page-head">
        <h1 class="title-xl" id="social-title" tabindex="-1">Social</h1>
        <p class="lede">Chat, watch and play with the Yextras community.</p>
      </header>
      <div class="social-grid">
        <a class="card social-card" href="${MAIN_DISCORD_URL}" target="_blank" rel="noopener noreferrer"
           title="Official Yextras Social Community Discord">
          <span class="social-ico">${icon("chat")}</span>
          <span class="title-l">Discord</span>
          <span class="sub">The Yextras community server. Chat, get help with Nobel SMP and find people to play with.</span>
          <span class="social-cta">Join the Discord ${icon("out")}</span>${NEW_TAB}
        </a>
        <a class="card social-card" href="${YOUTUBE_URL}" target="_blank" rel="noopener noreferrer"
           title="@Yextras channel">
          <span class="social-ico">${icon("play")}</span>
          <span class="title-l">YouTube</span>
          <span class="sub">Minecraft videos on the @Yextras channel. Subscribe to get new uploads.</span>
          <span class="social-cta">Open YouTube ${icon("out")}</span>${NEW_TAB}
        </a>
      </div>
      <div class="card ip-strip">
        <p class="sub">Playing Minecraft? The Nobel SMP address is <code>${ipText}</code>.</p>
        <button type="button" class="btn" id="copy-ip-social-btn" data-copy-ip title="Minecraft IP: ${ipText}">${icon("copy")}<span>Copy IP</span></button>
      </div>
    </section>
  `;
}
