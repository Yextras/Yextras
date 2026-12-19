// Home: block wordmark hero, server address, and tiles for each part of Yextras.
import { MAIN_DISCORD_URL, SERVER_IP, YOUTUBE_URL } from "../config.js";
import { escapeHtml } from "../dom.js";
import { cubeMarkup } from "../motion/cube.js";
import { icon, wordmarkSvg } from "../pixel.js";
import { NEW_TAB } from "./shared.js";

const ipText = escapeHtml(SERVER_IP);

export function homeView() {
  return `
    <section class="page" data-page="home" aria-labelledby="wordmark-title">
      <div class="hero">
        ${wordmarkSvg()}
        <div class="hero-copy">
          <p class="lede reveal" style="--i: 0">Minecraft videos, the Nobel SMP server and a community that plays together, all in one place.</p>
          <div class="hero-row reveal" style="--i: 1">
            <div class="ip-plate">
              <div class="ip-meta"><span class="ip-label">Nobel SMP server address</span><span class="ip-text">${ipText}</span></div>
              <button type="button" class="btn btn-primary" data-copy-ip data-magnetic>${icon("copy")}<span>Copy IP</span></button>
            </div>
            <a class="btn" href="${MAIN_DISCORD_URL}" target="_blank" rel="noopener noreferrer">${icon("chat")}<span>Join the Discord</span>${NEW_TAB}</a>
          </div>
        </div>
      </div>

      <div class="tiles">
        <article class="card tile-server reveal" style="--i: 2">
          <div class="tile-copy">
            <h2 class="title-l">Nobel SMP</h2>
            <p class="sub">Survival multiplayer with the Yextras community. Copy the address, add the server and you're in.</p>
            <div class="actions">
              <button type="button" class="btn btn-primary" data-route="minecraft" data-magnetic>How to join</button>
              <button type="button" class="btn" data-copy-ip>${icon("copy")}<span>Copy IP</span></button>
            </div>
          </div>
          <div class="tile-art">${cubeMarkup()}</div>
        </article>

        <article class="card tile-social reveal" style="--i: 3">
          <h2 class="title-m">Find us</h2>
          <ul class="link-list">
            <li><a class="link-row" href="${MAIN_DISCORD_URL}" target="_blank" rel="noopener noreferrer">
              <span class="link-ico">${icon("chat")}</span>
              <span><strong>Discord</strong><small>The Yextras community server</small></span>${icon("out")}${NEW_TAB}
            </a></li>
            <li><a class="link-row" href="${YOUTUBE_URL}" target="_blank" rel="noopener noreferrer">
              <span class="link-ico">${icon("play")}</span>
              <span><strong>YouTube</strong><small>@Yextras</small></span>${icon("out")}${NEW_TAB}
            </a></li>
          </ul>
        </article>

        <article class="card vhs tile-noclip reveal" style="--i: 4">
          <div class="vhs-hud" aria-hidden="true"><span class="rec">REC</span><span>NoClip</span></div>
          <h2 class="noclip-title">NoClip Horror</h2>
          <p class="sub">Our horror side project, with its own Discord and a Roblox game on the way.</p>
          <div class="actions"><button type="button" class="btn btn-nc" data-route="noclip">${icon("ghost")}<span>Enter NoClip</span></button></div>
        </article>

        <article class="card tile-account reveal" style="--i: 5">
          <h2 class="title-m">Your account</h2>
          <p class="sub" id="home-account-text">Sign in to set your Minecraft username and see your account status.</p>
          <div class="actions"><button type="button" class="btn" data-route="settings" id="home-account-btn">${icon("user")}<span>Sign in</span></button></div>
        </article>
      </div>
    </section>
  `;
}
