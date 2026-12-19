// Feedback the person can see: inline notices, toasts, busy buttons, field errors,
// copying the server address, and the ban dialog.
import { SERVER_IP } from "./config.js";
import { $, escapeHtml } from "./dom.js";
import { fail, succeed } from "./log.js";
import { scramble } from "./motion/scramble.js";
import { icon } from "./pixel.js";

export function showNotice(id, tone, title, body = "") {
  const el = $(id);
  if (!el) return;
  const glyph = tone === "error" ? "alert" : tone === "success" ? "check" : "info";
  el.dataset.tone = tone;
  el.setAttribute("role", tone === "error" ? "alert" : "status");
  el.innerHTML =
    `${icon(glyph)}<p class="notice-title">${escapeHtml(title)}</p>` +
    (body ? `<p class="notice-body">${escapeHtml(body)}</p>` : "");
  el.classList.remove("hidden", "is-new");
  void el.offsetWidth; // restart the entrance animation
  el.classList.add("is-new");
}

export function clearNotice(id) {
  const el = $(id);
  if (!el) return;
  el.classList.add("hidden");
  el.innerHTML = "";
}

export function toast(message, tone = "success") {
  const host = $("toasts");
  if (!host) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.dataset.tone = tone;
  el.innerHTML = `${icon(tone === "error" ? "alert" : "check")}<span>${escapeHtml(message)}</span>`;
  host.append(el);
  while (host.children.length > 3) host.firstElementChild.remove();
  setTimeout(() => {
    el.classList.add("is-leaving");
    setTimeout(() => el.remove(), 240);
  }, 3400);
}

export async function withBusy(btn, task) {
  if (btn?.getAttribute("aria-busy") === "true") return undefined;
  btn?.setAttribute("aria-busy", "true");
  if (btn) btn.disabled = true;
  try {
    return await task();
  } finally {
    btn?.removeAttribute("aria-busy");
    if (btn) btn.disabled = false;
  }
}

export function setFieldError(inputId, message) {
  const input = $(inputId);
  const out = $(`${inputId}-error`);
  if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
  if (out) out.textContent = message || "";
  if (message) input?.focus();
  return !message;
}

export function clearFieldErrors(...ids) {
  ids.forEach((id) => setFieldError(id, ""));
}

function legacyCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
  document.body.append(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

export async function copyText(text, stage) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
    await navigator.clipboard.writeText(text);
    succeed(stage, { copied: text });
    return true;
  } catch (err) {
    if (legacyCopy(text)) {
      succeed(stage, { copied: text, via: "execCommand" });
      return true;
    }
    fail(err, stage);
    return false;
  }
}

export async function copyServerIp(btn) {
  const ok = await copyText(SERVER_IP, "copy_server_ip");
  if (!ok) {
    toast("Couldn't copy. Select the address and copy it yourself.", "error");
    return;
  }
  toast(`Copied ${SERVER_IP}`);
  const plate = btn?.closest(".ip-plate");
  if (plate) {
    plate.classList.add("is-copied");
    scramble(plate.querySelector(".ip-text"), { duration: 520 });
  }
  if (btn && !btn.classList.contains("is-done")) {
    const original = btn.innerHTML;
    btn.classList.add("is-done");
    btn.innerHTML = `${icon("check")}<span>Copied</span>`;
    setTimeout(() => {
      btn.classList.remove("is-done");
      btn.innerHTML = original;
      plate?.classList.remove("is-copied");
    }, 1800);
  }
}

export function openBanDialog() {
  const dialog = $("ban-dialog");
  if (!dialog || dialog.open) return;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

export function closeBanDialog() {
  const dialog = $("ban-dialog");
  if (!dialog) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

export function setBanReason(reason) {
  const clean = reason?.trim() || "";
  const dialogReason = $("ban-dialog-reason");
  const bannerReason = $("ban-banner-reason");
  if (dialogReason) dialogReason.textContent = clean || "No reason was given.";
  if (bannerReason) bannerReason.textContent = clean ? `Reason: ${clean}` : "No reason was given.";
}
