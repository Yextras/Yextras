// The debug log in Settings shows the last result as JSON, same as before the split.
import { $ } from "./dom.js";

export function log(entry) {
  const el = $("log");
  if (el) el.textContent = JSON.stringify({ time: new Date().toISOString(), ...entry }, null, 2);
}

export function fail(err, stage) {
  const message = err?.message || String(err);
  const result = { ok: false, stage, error: message };
  if (err?.code) result.code = err.code;
  if (message.toLowerCase().includes("failed to fetch")) {
    result.hint =
      "Fetch failed. Is the Supabase project paused? Check the Site URL / Redirect URLs in Auth, " +
      "and any ad-blocker, VPN or DNS filter blocking *.supabase.co.";
  }
  log(result);
  return result;
}

export function succeed(stage, extra = {}) {
  const result = { ok: true, stage, ...extra };
  log(result);
  return result;
}
