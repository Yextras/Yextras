remove the verifcation part // Session, profile and sign-in flows. Ban and error states are shown in plain language.
import { PROFILE_COLUMNS, ROLE_LABELS, SUPABASE_ANON_KEY, SUPABASE_URL } from "./config.js";
import { $, val } from "./dom.js";
import { describeError } from "./errors.js";
import { fail, log, succeed } from "./log.js";
import { icon } from "./pixel.js";
import { isStaff, state } from "./state.js";
import { getClient } from "./supabase.js";
import { loadProfilesTable } from "./admin.js";
import {
  clearFieldErrors, clearNotice, closeBanDialog, openBanDialog, setBanReason,
  setFieldError, showNotice, toast, withBusy,
} from "./ui.js";

export const roleLabel = (r) => ROLE_LABELS[r] || (r ? r.charAt(0).toUpperCase() + r.slice(1) : "Member");

function setStatus(text) {
  const el = $("status-text");
  if (el) el.textContent = text;
}

export function setBadges({ mfa = false, banned = false, reason = "" } = {}) {
  const signedIn = state.role !== "guest";
  const roleEl = $("role-badge");
  const mfaEl = $("mfa-badge");
  const banEl = $("ban-badge");
  if (roleEl) roleEl.textContent = roleLabel(state.role);
  if (mfaEl) mfaEl.textContent = signedIn ? (mfa ? "On" : "Off") : "–";
  if (banEl) {
    banEl.textContent = signedIn ? (banned ? "Banned" : "Good") : "–";
    banEl.title = banned ? `Reason: ${reason || "none given"}` : "";
    if (signedIn) banEl.dataset.tone = banned ? "danger" : "ok";
    else delete banEl.dataset.tone;
  }
}

function renderAccount(user, profile) {
  const name = profile?.username || (user ? "Member" : "Guest");
  const card = $("account-card");
  if (card) card.dataset.auth = user ? "in" : "out";

  const chipName = $("chip-name");
  const chipRole = $("chip-role");
  if (chipName) chipName.textContent = user ? name : "Guest";
  if (chipRole) chipRole.textContent = user ? roleLabel(state.role) : "Sign in";

  const email = $("signed-in-email");
  if (email) email.textContent = user?.email || "";
  const summary = $("profile-summary");
  if (summary) summary.textContent = user ? name : "Not signed in";
  const id = $("profile-id");
  if (id) id.textContent = user ? `User ID ${user.id}` : "Sign in to see and edit your profile.";
  const fields = $("profile-fields");
  if (fields) fields.disabled = !user;
  const username = $("new-username");
  if (username && profile?.username && document.activeElement !== username) username.value = profile.username;
  if (username && !user) username.value = "";

  const homeText = $("home-account-text");
  const homeBtn = $("home-account-btn");
  if (homeText) {
    homeText.textContent = user
      ? `Signed in as ${name}. Edit your username or switch themes in Settings.`
      : "Sign in to set your Minecraft username and see your account status.";
  }
  if (homeBtn) homeBtn.innerHTML = `${icon("user")}<span>${user ? "Open settings" : "Sign in"}</span>`;
}

function renderBanState(user, profile) {
  const banned = Boolean(user && profile?.is_banned);
  document.documentElement.toggleAttribute("data-banned", banned);
  $("ban-banner")?.classList.toggle("hidden", !banned);
  if (!banned) {
    state.banDialogShownFor = null;
    return;
  }
  setBanReason(profile?.ban_reason);
  // the full notice shows once per page load, the banner stays as a reminder
  if (state.banDialogShownFor !== user.id) {
    state.banDialogShownFor = user.id;
    openBanDialog();
  }
}

export async function refreshSessionAndProfile() {
  try {
    const sb = await getClient();
    const { data: sessionData, error: sessionError } = await sb.auth.getSession();
    if (sessionError) {
      setStatus("Couldn't check your session.");
      const { title, body } = describeError(sessionError);
      showNotice("auth-notice", "error", title, body);
      return fail(sessionError, "get_session");
    }

    const user = sessionData.session?.user;
    if (!user) {
      state.role = "guest";
      state.lastProfile = null;
      $("admin")?.classList.add("hidden");
      setStatus("Signed out.");
      renderAccount(null, null);
      setBadges();
      renderBanState(null, null);
      return { ok: true, authenticated: false };
    }

    const { data: profile, error: profileError } = await sb
      .from("profiles")
      .select(PROFILE_COLUMNS)
      .eq("id", user.id)
      .maybeSingle();
    if (profileError) {
      setStatus("Signed in");
      const { body } = describeError(profileError);
      showNotice("profile-notice", "error", "Couldn't load your profile", body);
      return fail(profileError, "load_profile");
    }

    state.role = profile?.role || "member";
    state.lastProfile = profile;
    $("admin")?.classList.toggle("hidden", !isStaff());
    clearNotice("profile-notice");
    setStatus("Signed in");
    renderAccount(user, profile);
    setBadges({ mfa: profile?.mfa_enabled, banned: profile?.is_banned, reason: profile?.ban_reason });
    renderBanState(user, profile);

    if (isStaff()) await loadProfilesTable();
    return succeed("session_loaded", { userId: user.id, profile });
  } catch (err) {
    setStatus("Couldn't reach the login server.");
    const { title, body } = describeError(err);
    showNotice("auth-notice", "error", title, body);
    return fail(err, "session_fetch");
  }
}

export async function signOutAllSessions() {
  try {
    const sb = await getClient();
    const { error } = await sb.auth.signOut({ scope: "global" });
    if (error) return fail(error, "signout_global");
    await refreshSessionAndProfile();
    return succeed("signout_global");
  } catch (err) {
    return fail(err, "signout_global");
  }
}

function setAuthMode(mode) {
  state.authMode = mode === "signup" ? "signup" : "signin";
  const card = $("account-card");
  if (card) card.dataset.mode = state.authMode;
  document.querySelectorAll("[data-auth-mode]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.authMode === state.authMode));
  });
  $("password")?.setAttribute("autocomplete", state.authMode === "signup" ? "new-password" : "current-password");
  clearFieldErrors("email", "password");
  clearNotice("auth-notice");
}

function validateAuthFields() {
  clearFieldErrors("email", "password");
  const email = val("email");
  const password = $("password")?.value || "";
  if (!email) return setFieldError("email", "Enter your email.");
  if (!/^\S+@\S+\.\S+$/.test(email)) return setFieldError("email", "That doesn't look like an email address.");
  if (!password) return setFieldError("password", "Enter your password.");
  if (state.authMode === "signup" && password.length < 6) return setFieldError("password", "Use at least 6 characters.");
  return true;
}

function reportAuthError(err) {
  const details = describeError(err);
  showNotice("auth-notice", "error", details.title, details.body);
  if (details.ban) {
    setBanReason("");
    openBanDialog();
  }
}

async function handleSignIn() {
  clearNotice("auth-notice");
  if (!validateAuthFields()) return;
  await withBusy($("signin-btn"), async () => {
    try {
      const sb = await getClient();
      const { data, error } = await sb.auth.signInWithPassword({ email: val("email"), password: $("password")?.value || "" });
      if (error) {
        reportAuthError(error);
        return fail(error, "signin");
      }
      succeed("signin", { userId: data.user?.id || null });
      if ($("password")) $("password").value = "";
      await refreshSessionAndProfile();
      if (!state.lastProfile?.is_banned) toast(`Signed in as ${state.lastProfile?.username || data.user?.email || "member"}`);
    } catch (err) {
      reportAuthError(err);
      fail(err, "signin");
    }
  });
}

async function handleSignUp() {
  clearNotice("auth-notice");
  if (!validateAuthFields()) return;
  const email = val("email");
  const username = val("signup-username") || "member";
  await withBusy($("signup-btn"), async () => {
    try {
      const sb = await getClient();
      const { data, error } = await sb.auth.signUp({
        email,
        password: $("password")?.value || "",
        // Send the confirmation link back to this page, not Supabase's default Site URL.
        options: { data: { username }, emailRedirectTo: window.location.origin + window.location.pathname },
      });
      if (error) {
        reportAuthError(error);
        return fail(error, "signup");
      }
      const needsEmailConfirm = !data.session;
      succeed("signup", { userId: data.user?.id || null, needsEmailConfirm });
      if ($("password")) $("password").value = "";
      if (needsEmailConfirm) {
        setAuthMode("signin");
        showNotice(
          "auth-notice",
          "success",
          "Check your email",
          `We sent a confirmation link to ${email}. Open it and you'll be signed in. Nothing there? Check spam, or sign in if you already have an account.`,
        );
      } else {
        toast("Account created");
      }
      await refreshSessionAndProfile();
    } catch (err) {
      reportAuthError(err);
      fail(err, "signup");
    }
  });
}

async function handleSignOut(btn) {
  await withBusy(btn, async () => {
    try {
      const sb = await getClient();
      const { error } = await sb.auth.signOut();
      if (error) {
        const { title, body } = describeError(error);
        showNotice("auth-notice", "error", title, body);
        return fail(error, "signout");
      }
      succeed("signout");
      closeBanDialog();
      await refreshSessionAndProfile();
      toast("Signed out");
    } catch (err) {
      const { title, body } = describeError(err);
      showNotice("auth-notice", "error", title, body);
      fail(err, "signout");
    }
  });
}

async function handleSaveProfile() {
  clearNotice("profile-notice");
  clearFieldErrors("new-username");
  const username = val("new-username");
  if (!username) {
    setFieldError("new-username", "Enter a username.");
    return;
  }
  await withBusy($("save-profile-btn"), async () => {
    try {
      const sb = await getClient();
      const { data } = await sb.auth.getSession();
      const userId = data.session?.user?.id;
      if (!userId) {
        showNotice("profile-notice", "error", "You're signed out", "Sign in again to change your username.");
        return fail(new Error("Not signed in."), "save_profile");
      }
      const { error } = await sb.from("profiles").update({ username }).eq("id", userId);
      if (error) {
        const { title, body } = describeError(error);
        showNotice("profile-notice", "error", title, body);
        return fail(error, "save_profile");
      }
      succeed("save_profile", { username });
      await refreshSessionAndProfile();
      toast("Username saved");
    } catch (err) {
      const { title, body } = describeError(err);
      showNotice("profile-notice", "error", title, body);
      fail(err, "save_profile");
    }
  });
}

async function handlePing() {
  await withBusy($("ping-btn"), async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/health`, { headers: { apikey: SUPABASE_ANON_KEY } });
      log({ ok: res.ok, stage: "auth_health", status: res.status, body: await res.text() });
      if (res.ok) toast("The login server is up");
      else toast(`The login server answered with an error (${res.status})`, "error");
    } catch (err) {
      fail(err, "auth_health");
      toast("Can't reach the login server", "error");
    }
  });
}

export function wireAccount() {
  const on = (id, handler) => $(id)?.addEventListener("click", handler);

  document.querySelectorAll("[data-auth-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setAuthMode(btn.dataset.authMode));
  });
  $("auth-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.authMode === "signup") handleSignUp();
    else handleSignIn();
  });
  ["email", "password"].forEach((id) => {
    $(id)?.addEventListener("input", () => {
      if ($(id).getAttribute("aria-invalid") === "true") setFieldError(id, "");
    });
  });

  on("signout-btn", () => handleSignOut($("signout-btn")));
  on("signout-all-btn", () =>
    withBusy($("signout-all-btn"), async () => {
      const result = await signOutAllSessions();
      if (result.ok) toast("Signed out on every device");
      else {
        const { title, body } = describeError({ message: result.error, code: result.code });
        showNotice("auth-notice", "error", title, body);
      }
    }),
  );
  on("refresh-btn", () =>
    withBusy($("refresh-btn"), async () => {
      const result = await refreshSessionAndProfile();
      if (result.ok) toast("Account refreshed");
    }),
  );
  on("save-profile-btn", handleSaveProfile);
  on("ping-btn", handlePing);

  on("ban-details-btn", openBanDialog);
  on("ban-close-btn", closeBanDialog);
  on("ban-signout-btn", () => handleSignOut($("ban-signout-btn")));
  $("ban-dialog")?.addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeBanDialog(); // click on the backdrop
  });
}
