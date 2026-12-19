import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://edmlsjtbcsixpojejrhy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_1eZZIr5gg8CNYCb6ZC5YgQ_2TYHP2c8";
const NOCLIP_DISCORD_URL = "https://discord.gg/5hnEsHjDqh";
const SERVER_IP = "nobelsmpscripted.mcsh.gg";
const MAIN_DISCORD_URL = "https://discord.gg/rXby9EMHyP";
const YOUTUBE_URL = "https://www.youtube.com/@Yextras";

const ROUTES = ["home", "minecraft", "social", "noclip", "settings"];

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});

const CSS = `
  :root {
    --bg: #ffffff; --panel: #ffffff; --panel-2: #f3f5f9; --border: #dde2ea;
    --text: #111827; --muted: #5b6678;
    --accent: #2563eb; --accent-hover: #3b82f6;
    --danger: #dc2626; --danger-hover: #ef4444;
    --log-bg: #f6f8fb; --log-text: #1e293b;
    --nc-border: #bfd3f2; --nc-bg: #eef4fd; --nc-banner: #f7faff; --nc-title: #1d4ed8; --nc-text: #1e3a8a;
  }
  :root[data-theme="dark"] {
    --bg: #050608; --panel: #0c0e13; --panel-2: #11151d; --border: #1f2530;
    --text: #f3f6fb; --muted: #9aa6b8;
    --log-bg: #040507; --log-text: #cfe0ff;
    --nc-border: #1d3557; --nc-bg: #0b111c; --nc-banner: #06090f; --nc-title: #93c5fd; --nc-text: #dbeafe;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    background: var(--bg); color: var(--text);
    font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  }
  .shell { max-width: 1040px; margin: 0 auto; padding: 28px 20px 64px; display: grid; gap: 18px; }
  .header {
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
    padding: 20px 22px; background: var(--panel); border: 1px solid var(--border); border-radius: 14px;
  }
  .header h1 { margin: 0; font-size: 24px; letter-spacing: -0.02em; }
  .header p { margin: 4px 0 0; color: var(--muted); font-size: 13px; }
  .badges, .nav, .actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .badges { align-items: center; }
  .badge {
    padding: 6px 10px; border-radius: 999px; font-size: 12px;
    border: 1px solid var(--border); background: var(--panel-2);
  }
  .tab-active { border-color: var(--accent) !important; box-shadow: 0 0 0 1px var(--accent); }
  .page { display: grid; gap: 18px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 18px; }
  .card {
    background: var(--panel); border: 1px solid var(--border); border-radius: 14px;
    padding: 20px 22px; display: grid; gap: 12px; align-content: start;
  }
  .card h2 { margin: 0; font-size: 17px; }
  .hero h2 { font-size: 28px; letter-spacing: -0.02em; }
  .sub { margin: 0; color: var(--muted); font-size: 13px; line-height: 1.45; }
  .steps { margin: 0; padding-left: 20px; color: var(--muted); font-size: 13px; line-height: 1.8; }
  .ip-box {
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px;
    padding: 14px 16px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel-2);
  }
  .ip-box code { font-size: 16px; font-weight: 600; }
  .field { display: grid; gap: 6px; }
  .field label { font-size: 12px; color: var(--muted); }
  .input {
    width: 100%; padding: 10px 12px; border-radius: 9px; font-size: 14px;
    border: 1px solid var(--border); background: var(--bg); color: var(--text);
  }
  .input:focus { outline: none; border-color: var(--accent); }
  .btn {
    display: inline-flex; align-items: center; padding: 10px 14px; border-radius: 9px;
    border: 1px solid var(--border); background: var(--panel-2); color: var(--text);
    font-size: 13px; font-weight: 600; cursor: pointer; text-decoration: none;
  }
  .btn:hover { border-color: #38bdf8; }
  .btn-primary { border-color: var(--accent); background: var(--accent); color: #fff; }
  .btn-primary:hover { background: var(--accent-hover); }
  .btn-danger { border-color: var(--danger); background: var(--danger); color: #fff; }
  .btn-danger:hover { background: var(--danger-hover); }
  .table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 10px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { padding: 10px 12px; border-bottom: 1px solid var(--border); text-align: left; white-space: nowrap; }
  th { background: var(--panel-2); color: var(--muted); font-weight: 600; }
  .log {
    margin: 0; padding: 14px; border-radius: 10px; border: 1px solid var(--border);
    background: var(--log-bg); color: var(--log-text); font-size: 12px; line-height: 1.5;
    overflow: auto; max-height: 300px;
  }
  .noclip { border-color: var(--nc-border); background: linear-gradient(180deg, var(--panel) 0%, var(--nc-bg) 100%); }
  .noclip-banner {
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
    padding: 14px 16px; border-radius: 10px; border: 1px solid var(--nc-border); background: var(--nc-banner);
  }
  .noclip-title { margin: 0; font-size: 20px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--nc-title); }
  .coming-soon {
    margin: 0; padding: 14px 16px; border-radius: 10px; border: 1px dashed var(--nc-border);
    background: var(--nc-banner); color: var(--nc-text); font-size: 15px; font-weight: 600; letter-spacing: 0.03em;
  }
  .hidden { display: none !important; }
`;

const PROFILE_COLUMNS = "id, username, role, mfa_enabled, is_banned, ban_reason";

let role = "guest";

const $ = (id) => document.getElementById(id);
const val = (id) => $(id)?.value?.trim() || "";
const isStaff = () => role === "owner" || role === "moderator";
const routeFromHash = () => {
  const name = window.location.hash.replace("#/", "");
  return ROUTES.includes(name) ? name : "home";
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function log(entry) {
  const el = $("log");
  if (el) el.textContent = JSON.stringify({ time: new Date().toISOString(), ...entry }, null, 2);
}

function fail(err, stage) {
  const message = err?.message || String(err);
  const result = { ok: false, stage, error: message };
  if (message.toLowerCase().includes("failed to fetch")) {
    result.hint =
      "Fetch failed. Is the Supabase project paused? Check the Site URL / Redirect URLs in Auth, " +
      "and any ad-blocker, VPN or DNS filter blocking *.supabase.co.";
  }
  log(result);
  return result;
}

function succeed(stage, extra = {}) {
  const result = { ok: true, stage, ...extra };
  log(result);
  return result;
}

function setBadges({ mfa = false, banned = false, reason = "" } = {}) {
  $("role-badge").textContent = `Role: ${role}`;
  $("mfa-badge").textContent = `MFA: ${mfa ? "on" : "off"}`;
  $("ban-badge").textContent = banned ? `Status: banned (${reason || "no reason"})` : "Status: clean";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
  try {
    localStorage.setItem("yextras-theme", theme);
  } catch {
    // storage can be blocked, the theme just won't be remembered
  }
}

function loadSavedTheme() {
  try {
    applyTheme(localStorage.getItem("yextras-theme") === "dark" ? "dark" : "light");
  } catch {
    applyTheme("light");
  }
}

async function copyText(text, stage) {
  try {
    await navigator.clipboard.writeText(text);
    succeed(stage, { copied: text });
  } catch (err) {
    fail(err, stage);
  }
}

function renderShell() {
  if (!$("portal-styles")) {
    const style = document.createElement("style");
    style.id = "portal-styles";
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  (document.getElementById("app") || document.body).innerHTML = `
    <div class="shell">
      <header class="header">
        <div>
          <h1>Yextras</h1>
          <p id="status-text">Connecting...</p>
        </div>
        <div class="badges">
          <span class="badge" id="role-badge">Role: guest</span>
          <span class="badge" id="mfa-badge">MFA: unknown</span>
          <span class="badge" id="ban-badge">Status: clean</span>
        </div>
      </header>

      <nav class="nav" aria-label="Pages">
        <button type="button" class="btn" data-route="home">Home</button>
        <button type="button" class="btn" data-route="minecraft">Minecraft Server</button>
        <button type="button" class="btn" data-route="social">Social</button>
        <button type="button" class="btn" data-route="noclip">NoClip Horror</button>
        <button type="button" class="btn" data-route="settings">Settings</button>
      </nav>

      <!-- Home -->
      <section class="page" data-page="home">
        <div class="card hero">
          <h2>Welcome to Yextras</h2>
          <p class="sub">Minecraft videos, the Nobel SMP server, and our community, all in one place.</p>
          <div class="actions">
            <button type="button" class="btn btn-primary" data-route="minecraft">Join the server</button>
            <button type="button" class="btn" data-route="social">Community</button>
          </div>
        </div>
        <div class="grid">
          <div class="card">
            <h2>Minecraft Server</h2>
            <p class="sub">Get the Nobel SMP address and how to connect.</p>
            <div class="actions"><button type="button" class="btn" data-route="minecraft">Open</button></div>
          </div>
          <div class="card">
            <h2>Social</h2>
            <p class="sub">Discord and YouTube, with all our links in one spot.</p>
            <div class="actions"><button type="button" class="btn" data-route="social">Open</button></div>
          </div>
          <div class="card">
            <h2>NoClip Horror</h2>
            <p class="sub">The separate horror hub with its own Discord.</p>
            <div class="actions"><button type="button" class="btn" data-route="noclip">Open</button></div>
          </div>
          <div class="card">
            <h2>Settings</h2>
            <p class="sub">Sign in, edit your profile and change the theme.</p>
            <div class="actions"><button type="button" class="btn" data-route="settings">Open</button></div>
          </div>
        </div>
      </section>

      <!-- Minecraft Server -->
      <section class="page" data-page="minecraft">
        <div class="card">
          <h2>Nobel SMP</h2>
          <p class="sub">Server address:</p>
          <div class="ip-box">
            <code>${escapeHtml(SERVER_IP)}</code>
            <button type="button" class="btn btn-primary" id="copy-ip-btn">Copy IP</button>
          </div>
        </div>
        <div class="card">
          <h2>How to join</h2>
          <ol class="steps">
            <li>Open Minecraft and go to Multiplayer.</li>
            <li>Click Add Server.</li>
            <li>Paste the address above as the server address.</li>
            <li>Save, then join.</li>
          </ol>
        </div>
        <div class="card">
          <h2>Server Discord</h2>
          <p class="sub">Questions or need help? Ask in the community Discord.</p>
          <div class="actions">
            <a class="btn" href="${MAIN_DISCORD_URL}" target="_blank" rel="noopener noreferrer">Open Discord</a>
          </div>
        </div>
      </section>

      <!-- Social -->
      <section class="page" data-page="social">
        <div class="card">
          <h2>Social</h2>
          <p class="sub">Find us around the web.</p>
          <div class="actions">
            <a class="btn btn-primary" href="${MAIN_DISCORD_URL}" target="_blank" rel="noopener noreferrer"
               title="Official Yextras Social Community Discord">Discord</a>
            <a class="btn" href="${YOUTUBE_URL}" target="_blank" rel="noopener noreferrer"
               title="@Yextras channel">YouTube</a>
            <button type="button" class="btn" id="copy-ip-social-btn" title="Minecraft IP: ${escapeHtml(SERVER_IP)}">
              Nobel SMP: ${escapeHtml(SERVER_IP)}
            </button>
          </div>
        </div>
      </section>

      <!-- NoClip Horror -->
      <section class="page" data-page="noclip">
        <section class="card noclip">
          <div class="noclip-banner">
            <div>
              <h2 class="noclip-title">NoClip Horror</h2>
              <p class="sub">The horror hub, kept separate from the main Discord and server links.</p>
            </div>
            <a class="btn btn-primary" href="${NOCLIP_DISCORD_URL}" target="_blank" rel="noopener noreferrer">
              NoClip Discord
            </a>
          </div>
          <section class="card">
            <h2>Roblox</h2>
            <p class="coming-soon">Coming soon...</p>
          </section>
        </section>
      </section>

      <!-- Settings -->
      <section class="page" data-page="settings">
        <div class="grid">
          <section class="card">
            <h2>Account</h2>
            <p class="sub">Sign up or sign in to load your <code>profiles</code> record and unlock staff controls.</p>
            <div class="field">
              <label for="email">Email</label>
              <input class="input" id="email" type="email" autocomplete="email" placeholder="player@example.com">
            </div>
            <div class="field">
              <label for="password">Password</label>
              <input class="input" id="password" type="password" autocomplete="current-password" placeholder="••••••••">
            </div>
            <div class="field">
              <label for="signup-username">Minecraft username (for signup)</label>
              <input class="input" id="signup-username" type="text" placeholder="UnstablePlays">
            </div>
            <div class="actions">
              <button class="btn btn-primary" id="signup-btn" type="button">Sign Up</button>
              <button class="btn" id="signin-btn" type="button">Sign In</button>
              <button class="btn" id="signout-btn" type="button">Sign Out</button>
              <button class="btn" id="signout-all-btn" type="button">Sign Out Everywhere</button>
              <button class="btn" id="refresh-btn" type="button">Refresh</button>
            </div>
          </section>

          <section class="card">
            <h2>Your Profile</h2>
            <p class="sub" id="profile-summary">Not signed in.</p>
            <div class="field">
              <label for="new-username">Change username</label>
              <input class="input" id="new-username" type="text" placeholder="New username">
            </div>
            <div class="actions">
              <button class="btn btn-primary" id="save-profile-btn" type="button">Save</button>
              <button class="btn" id="ping-btn" type="button">Test Auth Endpoint</button>
            </div>
          </section>

          <section class="card">
            <h2>Appearance</h2>
            <p class="sub">Pick a theme. It's remembered on this device.</p>
            <div class="actions">
              <button class="btn" id="theme-light-btn" type="button">Light</button>
              <button class="btn" id="theme-dark-btn" type="button">Dark</button>
            </div>
          </section>
        </div>

        <section class="card hidden" id="admin">
          <h2>Admin Moderation</h2>
          <p class="sub">Calls <code>set_user_ban(target_user_id, banned, reason)</code> with your session.</p>
          <div class="grid">
            <div class="field">
              <label for="target-id">Target user UUID</label>
              <input class="input" id="target-id" type="text" placeholder="00000000-0000-0000-0000-000000000000">
            </div>
            <div class="field">
              <label for="ban-reason">Ban reason</label>
              <input class="input" id="ban-reason" type="text" placeholder="Rule violation">
            </div>
          </div>
          <div class="actions">
            <button class="btn btn-danger" id="ban-btn" type="button">Ban</button>
            <button class="btn btn-primary" id="unban-btn" type="button">Unban</button>
            <button class="btn" id="save-reason-btn" type="button">Update Reason Only</button>
            <button class="btn" id="load-profiles-btn" type="button">Load Profiles</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Username</th><th>Role</th><th>MFA</th><th>Banned</th><th>Reason</th><th>UUID</th></tr>
              </thead>
              <tbody id="profiles-body">
                <tr><td colspan="6">Nothing loaded yet.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <h2>Debug Log</h2>
          <pre class="log" id="log">Ready.</pre>
        </section>
      </section>
    </div>
  `;
}

export function setYextrasRoute(route = "home") {
  const target = ROUTES.includes(route) ? route : "home";

  document.querySelectorAll("[data-page]").forEach((page) => {
    page.classList.toggle("hidden", page.dataset.page !== target);
  });
  document.querySelectorAll(".nav [data-route]").forEach((btn) => {
    const active = btn.dataset.route === target;
    btn.classList.toggle("tab-active", active);
    btn.classList.toggle("btn-primary", active);
  });

  const hash = `#/${target}`;
  if (window.location.hash !== hash) history.replaceState(null, "", hash);
}

export async function loadProfilesTable() {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select(PROFILE_COLUMNS)
      .order("username", { ascending: true });
    if (error) return fail(error, "load_profiles_table");

    const body = $("profiles-body");
    if (body) {
      body.innerHTML = data?.length
        ? data.map((p) => `
            <tr>
              <td>${escapeHtml(p.username || "")}</td>
              <td>${escapeHtml(p.role || "member")}</td>
              <td>${p.mfa_enabled ? "yes" : "no"}</td>
              <td>${p.is_banned ? "yes" : "no"}</td>
              <td>${escapeHtml(p.ban_reason || "")}</td>
              <td><code>${escapeHtml(p.id)}</code></td>
            </tr>`).join("")
        : `<tr><td colspan="6">No rows returned.</td></tr>`;
    }
    return succeed("load_profiles_table", { count: data?.length ?? 0 });
  } catch (err) {
    return fail(err, "load_profiles_table");
  }
}

export async function refreshSessionAndProfile() {
  const statusEl = $("status-text");
  const summaryEl = $("profile-summary");
  const setStatus = (text) => statusEl && (statusEl.textContent = text);

  try {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) {
      setStatus("Session error.");
      return fail(sessionError, "get_session");
    }

    const user = sessionData.session?.user;
    if (!user) {
      role = "guest";
      $("admin")?.classList.add("hidden");
      setStatus("Signed out.");
      if (summaryEl) summaryEl.textContent = "Not signed in.";
      setBadges();
      return { ok: true, authenticated: false };
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select(PROFILE_COLUMNS)
      .eq("id", user.id)
      .maybeSingle();
    if (profileError) {
      setStatus("Couldn't load your profile.");
      return fail(profileError, "load_profile");
    }

    role = profile?.role || "member";
    $("admin")?.classList.toggle("hidden", !isStaff());

    setStatus(`Signed in as ${user.email}`);
    if (summaryEl) summaryEl.textContent = `${profile?.username || "member"} · ${role} · ${user.id}`;
    if (profile?.username) $("new-username").value = profile.username;

    setBadges({
      mfa: profile?.mfa_enabled,
      banned: profile?.is_banned,
      reason: profile?.ban_reason,
    });

    if (isStaff()) await loadProfilesTable();

    return succeed("session_loaded", { userId: user.id, profile });
  } catch (err) {
    setStatus("Couldn't reach Supabase.");
    return fail(err, "session_fetch");
  }
}

export async function setUserBan(targetUserId, banned, reason = "") {
  if (!targetUserId) return fail(new Error("Target user UUID is required."), "validation");

  try {
    const { error } = await supabase.rpc("set_user_ban", {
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
    const { error } = await supabase.from("profiles").update({ ban_reason: reason }).eq("id", targetUserId);
    if (error) return fail(error, "update_ban_reason");

    await loadProfilesTable();
    return succeed("update_ban_reason", { targetUserId, reason });
  } catch (err) {
    return fail(err, "update_ban_reason");
  }
}

export async function signOutAllSessions() {
  try {
    const { error } = await supabase.auth.signOut({ scope: "global" });
    if (error) return fail(error, "signout_global");

    await refreshSessionAndProfile();
    return succeed("signout_global");
  } catch (err) {
    return fail(err, "signout_global");
  }
}

function wireEvents() {
  const on = (id, handler) => $(id)?.addEventListener("click", handler);

  // every button with data-route (nav and Home cards) switches pages
  document.querySelectorAll("[data-route]").forEach((btn) => {
    btn.addEventListener("click", () => setYextrasRoute(btn.dataset.route));
  });

  on("copy-ip-btn", () => copyText(SERVER_IP, "copy_server_ip"));
  on("copy-ip-social-btn", () => copyText(SERVER_IP, "copy_server_ip"));
  on("theme-light-btn", () => applyTheme("light"));
  on("theme-dark-btn", () => applyTheme("dark"));

  on("signup-btn", async () => {
    const username = val("signup-username") || "member";
    try {
      const { data, error } = await supabase.auth.signUp({
        email: val("email"),
        password: $("password")?.value || "",
        options: { data: { username } },
      });
      if (error) return fail(error, "signup");
      succeed("signup", { userId: data.user?.id || null, needsEmailConfirm: !data.session });
      await refreshSessionAndProfile();
    } catch (err) {
      fail(err, "signup");
    }
  });

  on("signin-btn", async () => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: val("email"),
        password: $("password")?.value || "",
      });
      if (error) return fail(error, "signin");
      succeed("signin", { userId: data.user?.id || null });
      await refreshSessionAndProfile();
    } catch (err) {
      fail(err, "signin");
    }
  });

  on("signout-btn", async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) return fail(error, "signout");
      succeed("signout");
      await refreshSessionAndProfile();
    } catch (err) {
      fail(err, "signout");
    }
  });

  on("signout-all-btn", signOutAllSessions);
  on("refresh-btn", refreshSessionAndProfile);

  on("save-profile-btn", async () => {
    const username = val("new-username");
    try {
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user?.id;
      if (!userId) return fail(new Error("Not signed in."), "save_profile");

      const { error } = await supabase.from("profiles").update({ username }).eq("id", userId);
      if (error) return fail(error, "save_profile");
      succeed("save_profile", { username });
      await refreshSessionAndProfile();
    } catch (err) {
      fail(err, "save_profile");
    }
  });

  on("ping-btn", async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/health`, { headers: { apikey: SUPABASE_ANON_KEY } });
      log({ ok: res.ok, stage: "auth_health", status: res.status, body: await res.text() });
    } catch (err) {
      fail(err, "auth_health");
    }
  });

  on("ban-btn", () => setUserBan(val("target-id"), true, val("ban-reason")));
  on("unban-btn", () => setUserBan(val("target-id"), false));
  on("save-reason-btn", () => updateBanReason(val("target-id"), val("ban-reason")));
  on("load-profiles-btn", loadProfilesTable);

  window.addEventListener("hashchange", () => setYextrasRoute(routeFromHash()));
}

loadSavedTheme();
renderShell();
wireEvents();
setYextrasRoute(routeFromHash());

supabase.auth.onAuthStateChange(() => refreshSessionAndProfile());
refreshSessionAndProfile();

globalThis.YextrasPortal = {
  supabase,
  refreshSessionAndProfile,
  loadProfilesTable,
  setUserBan,
  updateBanReason,
  signOutAllSessions,
  setYextrasRoute,
  NOCLIP_DISCORD_URL,
};
