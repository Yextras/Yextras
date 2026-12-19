// Links in Supabase emails (confirm sign-up, change email) come back to the site with the
// result in the URL: a session (#access_token=…&refresh_token=…&type=signup) or an error
// (#error=access_denied&error_code=otp_expired&error_description=…).
// The hash router would swap that for #/home before Supabase finished loading and the result
// would be lost, so it's read here first, cleared from the address bar, and finished once the
// client is ready.
import { refreshSessionAndProfile } from "./account.js";
import { describeError } from "./errors.js";
import { fail, succeed } from "./log.js";
import { state } from "./state.js";
import { getClient } from "./supabase.js";
import { showNotice, toast } from "./ui.js";

const MARKERS = ["access_token", "error", "error_code", "error_description"];
const DONE = {
  signup: "Email confirmed, you're signed in",
  invite: "Invite accepted, you're signed in",
  email_change: "Email address updated",
};

// Call before the router reads the hash. Returns null on a normal page load.
export function takeAuthCallback() {
  const fromHash = new URLSearchParams(window.location.hash.slice(1));
  const fromQuery = new URLSearchParams(window.location.search);
  const has = (params) => MARKERS.some((key) => params.has(key));
  const params = has(fromHash) ? fromHash : has(fromQuery) ? fromQuery : null;
  if (!params) return null;

  // Keep tokens out of the address bar and history. The Account page shows the result.
  history.replaceState(null, "", `${window.location.pathname}#/settings`);
  return {
    accessToken: params.get("access_token"),
    refreshToken: params.get("refresh_token"),
    type: params.get("type"),
    errorCode: params.get("error_code") || params.get("error"),
    errorDescription: params.get("error_description"),
  };
}

function showLinkError(err, fallbackBody) {
  const details = describeError(err);
  const generic = details.title === "Something went wrong";
  showNotice(
    "auth-notice",
    "error",
    generic ? "That email link didn't work" : details.title,
    generic ? fallbackBody : details.body,
  );
}

export async function finishAuthCallback(callback) {
  if (!callback.accessToken || callback.errorCode || callback.errorDescription) {
    const err = { code: callback.errorCode || "", message: callback.errorDescription || "" };
    showLinkError(err, callback.errorDescription || "Sign in with your email and password instead.");
    fail(err, "email_link");
    await refreshSessionAndProfile();
    return;
  }
  try {
    const sb = await getClient();
    const { error } = await sb.auth.setSession({
      access_token: callback.accessToken,
      refresh_token: callback.refreshToken || "",
    });
    if (error) throw error;
    succeed("email_link", { type: callback.type });
    await refreshSessionAndProfile();
    if (!state.lastProfile?.is_banned) toast(DONE[callback.type] || "Signed in");
  } catch (err) {
    showLinkError(err, "Sign in with your email and password instead.");
    fail(err, "email_link");
    await refreshSessionAndProfile();
  }
}
