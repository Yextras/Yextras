// Nobel SMP: the server address and how to join on Java or Bedrock.
import { BEDROCK_PORT, MAIN_DISCORD_URL, SERVER_IP } from "../config.js";
import { $, escapeHtml } from "../dom.js";
import { icon } from "../pixel.js";
import { NEW_TAB } from "./shared.js";

const ipText = escapeHtml(SERVER_IP);

export function minecraftView() {
  return `
    <section class="page" data-page="minecraft" aria-labelledby="minecraft-title">
      <header class="page-head">
        <h1 class="title-xl" id="minecraft-title" tabindex="-1">Nobel SMP</h1>
        <p class="lede">Survival multiplayer for the Yextras community. Copy the address, add the server and you're in.</p>
      </header>
      <div class="ip-plate ip-plate-lg">
        <div class="ip-meta"><span class="ip-label">Server address</span><span class="ip-text">${ipText}</span></div>
        <button type="button" class="btn btn-primary" id="copy-ip-btn" data-copy-ip data-magnetic>${icon("copy")}<span>Copy IP</span></button>
      </div>
      <div class="split">
        <article class="card">
          <div class="card-head">
            <h2 class="title-m">How to join</h2>
            <div class="seg" role="tablist" aria-label="Minecraft edition">
              <button type="button" role="tab" id="tab-java" aria-selected="true" aria-controls="steps-java" data-edition="java">Java</button>
              <button type="button" role="tab" id="tab-bedrock" aria-selected="false" aria-controls="steps-bedrock" data-edition="bedrock" tabindex="-1">Bedrock</button>
            </div>
          </div>
          <ol class="steps" id="steps-java" role="tabpanel" aria-labelledby="tab-java">
            <li><span>Open <strong>Minecraft: Java Edition</strong> and select <strong>Multiplayer</strong>.</span></li>
            <li><span>Select <strong>Add Server</strong>.</span></li>
            <li><span>Paste <code>${ipText}</code> into <strong>Server Address</strong>.</span></li>
            <li><span>Select <strong>Done</strong>, then join Nobel SMP from your server list.</span></li>
          </ol>
          <ol class="steps hidden" id="steps-bedrock" role="tabpanel" aria-labelledby="tab-bedrock">
            <li><span>Open <strong>Minecraft</strong> and select <strong>Play</strong>.</span></li>
            <li><span>Open the <strong>Servers</strong> tab and select <strong>Add Server</strong>.</span></li>
            <li><span>Enter <code>${ipText}</code> as the address and <code>${BEDROCK_PORT}</code> as the port.</span></li>
            <li><span>Select <strong>Save</strong>, then join.</span></li>
          </ol>
        </article>
        <article class="card">
          <h2 class="title-m">Need a hand?</h2>
          <p class="sub">Can't connect, or got a question about the server? Ask in the Yextras Discord.</p>
          <div class="actions">
            <a class="btn" href="${MAIN_DISCORD_URL}" target="_blank" rel="noopener noreferrer">${icon("chat")}<span>Join the Discord</span>${NEW_TAB}</a>
          </div>
        </article>
      </div>
    </section>
  `;
}

function selectEdition(edition) {
  document.querySelectorAll("[data-edition]").forEach((tab) => {
    const active = tab.dataset.edition === edition;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    $(tab.getAttribute("aria-controls"))?.classList.toggle("hidden", !active);
  });
}

// Java / Bedrock tabs, with arrow keys moving between them.
export function wireMinecraft() {
  document.querySelectorAll("[data-edition]").forEach((tab) => {
    tab.addEventListener("click", () => selectEdition(tab.dataset.edition));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const next = tab.dataset.edition === "java" ? "bedrock" : "java";
      selectEdition(next);
      document.querySelector(`[data-edition="${next}"]`)?.focus();
    });
  });
}
