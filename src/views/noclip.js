// NoClip Horror: the separate horror hub, with its own found-footage look.
import { NOCLIP_DISCORD_URL } from "../config.js";
import { icon } from "../pixel.js";
import { NEW_TAB } from "./shared.js";

export function noclipView() {
  return `
    <section class="page noclip" data-page="noclip" aria-labelledby="noclip-title">
      <div class="card vhs">
        <div class="vhs-hud" aria-hidden="true"><span class="rec">REC</span><span>NoClip Horror</span></div>
        <h1 class="title-xl noclip-title" id="noclip-title" tabindex="-1">NoClip Horror</h1>
        <p class="lede">The horror hub, kept separate from the main Yextras server and Discord.</p>
        <div class="actions">
          <a class="btn btn-nc" href="${NOCLIP_DISCORD_URL}" target="_blank" rel="noopener noreferrer">${icon("ghost")}<span>Join the NoClip Discord</span>${NEW_TAB}</a>
        </div>
      </div>
      <section class="card vhs">
        <h2 class="title-m noclip-title">Roblox game</h2>
        <p class="coming-soon">Coming soon</p>
        <p class="sub">The NoClip Horror game is still in development. Join the NoClip Discord to hear when it's playable.</p>
      </section>
    </section>
  `;
}
