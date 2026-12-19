// Staff moderation: list profiles, ban, unban and edit ban reasons.
import { PROFILE_COLUMNS, ROLE_LABELS } from "./config.js";
import { $, escapeHtml, val } from "./dom.js";
import { describeError } from "./errors.js";
import { fail, succeed } from "./log.js";
import { getClient } from "./supabase.js";
import { clearNotice, showNotice, withBusy } from "./ui.js";

const roleLabel = (r) => ROLE_LABELS[r] || r;

export async function loadProfilesTable() {
  try {
    const sb = await getClient();
    const { data, error } = await sb.from("profiles").select(PROFILE_COLUMNS).order("username", { ascending: true });
    if (error) return fail(error, "load_profiles_table");

    const body = $("profiles-body");
    if (body) {
      body.innerHTML = data?.length
        ? data.map((p) => `
            <tr class="${p.is_banned ? "is-banned" : ""}">
              <td>${escapeHtml(p.username || "")}</td>
              <td>${escapeHtml(roleLabel(p.role || "member"))}</td>
              <td>${p.mfa_enabled ? "On" : "Off"}</td>
              <td>${p.is_banned ? "Yes" : "No"}</td>
              <td>${escapeHtml(p.ban_reason || "")}</td>
              <td><button type="button" class="uuid-btn" data-uuid="${escapeHtml(p.id)}" title="Use this user ID">${escapeHtml(p.id)}</button></td>
            </tr>`).join("")
        : `<tr><td colspan="6">No profiles found.</td></tr>`;
    }
    return succeed("load_profiles_table", { count: data?.length ?? 0 });
  } catch (err) {
    return fail(err, "load_profiles_table");
  }
}

export async function setUserBan(targetUserId, banned, reason = "") {
  if (!targetUserId) return fail(new Error("Target user UUID is required."), "validation");
  try {
    const sb = await getClient();
    const { error } = await sb.rpc("set_user_ban", {
      target_user_id: targetUserId,
      banned: Boolean(banned),
      reason: banned ? reason : "",
    });
    if (error) return fail(error, "rpc_set_user_ban");
    await loadProfilesTable();
    return succeed("rpc_set_user_ban", { targetUserId, banned: Boolean(banned), reason });
  } catch (err) {
    return fail(err, "rpc_set_user_ban");
  }
}

export async function updateBanReason(targetUserId, reason = "") {
  if (!targetUserId) return fail(new Error("Target user UUID is required."), "validation");
  try {
    const sb = await getClient();
    const { error } = await sb.from("profiles").update({ ban_reason: reason }).eq("id", targetUserId);
    if (error) return fail(error, "update_ban_reason");
    await loadProfilesTable();
    return succeed("update_ban_reason", { targetUserId, reason });
  } catch (err) {
    return fail(err, "update_ban_reason");
  }
}

// Wraps a moderation call with a busy state and a plain-language result.
async function moderate(btn, action, successText) {
  clearNotice("admin-notice");
  const target = val("target-id");
  if (!target) {
    showNotice("admin-notice", "error", "Choose a user first", "Pick someone from the list below or paste their user ID.");
    $("target-id")?.focus();
    return;
  }
  await withBusy(btn, async () => {
    const result = await action(target);
    if (result?.ok) {
      showNotice("admin-notice", "success", successText, `User ID ${target}`);
    } else {
      const { title, body } = describeError({ message: result?.error, code: result?.code });
      showNotice("admin-notice", "error", title, body);
    }
  });
}

export function wireAdmin() {
  const on = (id, handler) => $(id)?.addEventListener("click", handler);
  on("ban-btn", () => moderate($("ban-btn"), (id) => setUserBan(id, true, val("ban-reason")), "User banned"));
  on("unban-btn", () => moderate($("unban-btn"), (id) => setUserBan(id, false), "User unbanned"));
  on("save-reason-btn", () => moderate($("save-reason-btn"), (id) => updateBanReason(id, val("ban-reason")), "Ban reason updated"));
  on("load-profiles-btn", () =>
    withBusy($("load-profiles-btn"), async () => {
      const result = await loadProfilesTable();
      if (!result.ok) {
        const { title, body } = describeError({ message: result.error, code: result.code });
        showNotice("admin-notice", "error", title, body);
      }
    }),
  );
  // clicking a user ID in the table fills the form
  $("profiles-body")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-uuid]");
    if (!btn) return;
    const input = $("target-id");
    if (input) input.value = btn.dataset.uuid;
    const reasonCell = btn.closest("tr")?.children[4];
    const reason = $("ban-reason");
    if (reason && reasonCell) reason.value = reasonCell.textContent.trim();
    input?.focus();
  });
}
