<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Yextras Portal</title>
    <style>
      :root {
        --bg: #050608;
        --panel: #0c0e13;
        --panel-2: #11151d;
        --border: #1f2530;
        --text: #f3f6fb;
        --muted: #9aa6b8;
        --accent: #2563eb;
        --accent-hover: #3b82f6;
        --danger: #dc2626;
        --danger-hover: #ef4444;
      }
      * { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        background: var(--bg);
        color: var(--text);
        font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      }
      .yx-shell {
        max-width: 1040px;
        margin: 0 auto;
        padding: 28px 20px 64px;
        display: grid;
        gap: 18px;
      }
      .yx-header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 20px 22px;
        background: var(--panel);
        border: 1px solid var(--border);
        border-radius: 14px;
      }
      .yx-brand h1 { margin: 0; font-size: 24px; letter-spacing: -0.02em; }
      .yx-brand p { margin: 4px 0 0; color: var(--muted); font-size: 13px; }
      .yx-badges { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .yx-badge {
        padding: 6px 10px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--panel-2);
        color: var(--text);
        font-size: 12px;
      }
      .yx-nav {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .yx-tab-active {
        border-color: var(--accent) !important;
        box-shadow: 0 0 0 1px var(--accent);
      }
      .yx-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
        gap: 18px;
      }
      .yx-card {
        background: var(--panel);
        border: 1px solid var(--border);
        border-radius: 14px;
        padding: 20px 22px;
        display: grid;
        gap: 12px;
      }
      .yx-card h2 { margin: 0; font-size: 17px; }
      .yx-sub { margin: 0; color: var(--muted); font-size: 13px; line-height: 1.45; }
      .yx-field { display: grid; gap: 6px; }
      .yx-field label { font-size: 12px; color: var(--muted); }
      .yx-input {
        width: 100%;
        padding: 10px 12px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--bg);
        color: var(--text);
        font-size: 14px;
      }
      .yx-input:focus { outline: none; border-color: var(--accent); }
      .yx-actions { display: flex; flex-wrap: wrap; gap: 8px; }
      .yx-btn {
        padding: 10px 14px;
        border-radius: 9px;
        border: 1px solid var(--border);
        background: var(--panel-2);
        color: var(--text);
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
      }
      .yx-btn:hover { border-color: #3a4558; }
      .yx-btn-primary { border-color: var(--accent); background: var(--accent); color: #ffffff; }
      .yx-btn-primary:hover { background: var(--accent-hover); }
      .yx-btn-danger { border-color: var(--danger); background: var(--danger); color: #ffffff; }
      .yx-btn-danger:hover { background: var(--danger-hover); }
      .yx-table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 10px; }
      table.yx-table { width: 100%; border-collapse: collapse; font-size: 13px; }
      table.yx-table th, table.yx-table td {
        padding: 10px 12px;
        border-bottom: 1px solid var(--border);
        text-align: left;
        white-space: nowrap;
      }
      table.yx-table th { background: var(--panel-2); color: var(--muted); font-weight: 600; }
      .yx-log {
        margin: 0;
        padding: 14px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: #040507;
        color: #cfe0ff;
        font-size: 12px;
        line-height: 1.5;
        overflow: auto;
        max-height: 300px;
      }
      .yx-noclip-shell {
        border-color: #1d3557;
        background: linear-gradient(180deg, #070a10 0%, #0b111c 100%);
      }
      .yx-noclip-banner {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 14px 16px;
        border-radius: 10px;
        border: 1px solid #1e3a5f;
        background: #06090f;
      }
      .yx-noclip-title {
        margin: 0;
        font-size: 20px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #93c5fd;
      }
      .yx-coming-soon {
        margin: 0;
        padding: 14px 16px;
        border-radius: 10px;
        border: 1px dashed #2b4c7e;
        background: #05080d;
        color: #dbeafe;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.03em;
      }
      .yx-hidden { display: none !important; }
    </style>
  </head>
  <body>
    <div id="app"></div>

    <script type="module">
      import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

      const SUPABASE_URL = "https://edmlsjtbcsixpojejrhy.supabase.co";
      const SUPABASE_ANON_KEY = "sb_publishable_1eZZIr5gg8CNYCb6ZC5YgQ_2TYHP2c8";
      const NOCLIP_DISCORD_URL = "https://discord.gg/5hnEsHjDqh";

      const YEXTRAS_COMMUNITY_LINKS = [
        {
          label: "Nobel SMP",
          copyValue: "nobelsmpscripted.mcsh.gg",
          note: "Minecraft IP: nobelsmpscripted.mcsh.gg"
        },
        {
          label: "Discord",
          href: "https://discord.gg/rXby9EMHyP",
          note: "Official Yextras Social Community Discord"
        },
        {
          label: "YouTube",
          href: "https://www.youtube.com/@Yextras",
          note: "@Yextras channel"
        }
      ];

      export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });

      function escapeHtml(value) {
        return String(value)
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;");
      }

      function formatError(err, stage) {
        const message = err?.message || String(err);
        const isFetch = message.toLowerCase().includes("failed to fetch");
        return {
          ok: false,
          stage,
          error: message,
          ...(isFetch
            ? {
                hint: "Browser fetch failed. Check: (1) project edmlsjtbcsixpojejrhy is active/not paused, (2) Site URL & Redirect URLs in Supabase Auth, (3) Shields/ad-blockers/VPN/DNS for *.supabase.co."
              }
            : {})
        };
      }

      function writeLog(entry) {
        const el = document.getElementById("yx-log");
        if (!el) return;
        el.textContent = JSON.stringify({ time: new Date().toISOString(), ...entry }, null, 2);
      }

      function setBadges({ role = "guest", mfa = false, banned = false, reason = "" }) {
        const roleBadge = document.getElementById("yx-role-badge");
        const mfaBadge = document.getElementById("yx-mfa-badge");
        const banBadge = document.getElementById("yx-ban-badge");
        if (roleBadge) roleBadge.textContent = `Role: ${role}`;
        if (mfaBadge) mfaBadge.textContent = `MFA: ${mfa ? "on" : "off"}`;
        if (banBadge) banBadge.textContent = banned ? `Status: banned (${reason || "no reason"})` : "Status: clean";
      }

      function renderShell() {
        const root = document.getElementById("app") || document.body;
        root.innerHTML = `
          <div class="yx-shell">
            <header class="yx-header">
              <div class="yx-brand">
                <h1>Yextras Portal</h1>
                <p id="yx-status-text">Initializing connection...</p>
              </div>
              <div class="yx-badges">
                <span class="yx-badge" id="yx-role-badge">Role: guest</span>
                <span class="yx-badge" id="yx-mfa-badge">MFA: unknown</span>
                <span class="yx-badge" id="yx-ban-badge">Status: clean</span>
              </div>
            </header>

            <nav class="yx-nav" id="yx-nav" aria-label="Portal sections">
              <button type="button" class="yx-btn yx-btn-primary yx-tab-active" id="yx-nav-social">Social & Portal</button>
              <button type="button" class="yx-btn" id="yx-nav-noclip">NoClip Horror</button>
            </nav>

            <div class="yx-grid" data-social-view>
              <section class="yx-card" id="yx-auth-card">
                <h2>Account Auth</h2>
                <p class="yx-sub">Sign up or sign in to load your <code>profiles</code> record and unlock staff controls.</p>
                <div class="yx-field">
                  <label for="yx-email">Email</label>
                  <input class="yx-input" id="yx-email" type="email" autocomplete="email" placeholder="player@example.com">
                </div>
                <div class="yx-field">
                  <label for="yx-password">Password</label>
                  <input class="yx-input" id="yx-password" type="password" autocomplete="current-password" placeholder="••••••••">
                </div>
                <div class="yx-field">
                  <label for="yx-username">Minecraft Username (signup)</label>
                  <input class="yx-input" id="yx-username" type="text" placeholder="UnstablePlays">
                </div>
                <div class="yx-actions">
                  <button class="yx-btn yx-btn-primary" id="yx-signup-btn" type="button">Sign Up</button>
                  <button class="yx-btn" id="yx-signin-btn" type="button">Sign In</button>
                  <button class="yx-btn" id="yx-signout-btn" type="button">Sign Out</button>
                  <button class="yx-btn" id="yx-signout-all-btn" type="button">Sign Out All</button>
                  <button class="yx-btn" id="yx-refresh-btn" type="button">Refresh</button>
                </div>
              </section>

              <section class="yx-card" id="yx-profile-card">
                <h2>Current Profile</h2>
                <p class="yx-sub" id="yx-profile-summary">No active session.</p>
                <div class="yx-field">
                  <label for="yx-display-username">Update Username</label>
                  <input class="yx-input" id="yx-display-username" type="text" placeholder="New username">
                </div>
                <div class="yx-actions">
                  <button class="yx-btn yx-btn-primary" id="yx-save-profile-btn" type="button">Save Profile</button>
                  <button class="yx-btn" id="yx-ping-btn" type="button">Test Auth Endpoint</button>
                </div>
              </section>
            </div>

            <section class="yx-card yx-hidden" id="admin" data-social-view>
              <h2>Admin Moderation (#admin)</h2>
              <p class="yx-sub">Calls <code>set_user_ban(target_user_id, banned, reason)</code> via RPC with your authenticated session.</p>
              <div class="yx-grid">
                <div class="yx-field">
                  <label for="yx-target-id">Target User UUID</label>
                  <input class="yx-input" id="yx-target-id" type="text" placeholder="00000000-0000-0000-0000-000000000000">
                </div>
                <div class="yx-field">
                  <label for="yx-ban-reason">Ban Reason</label>
                  <input class="yx-input" id="yx-ban-reason" type="text" placeholder="Rule violation">
                </div>
              </div>
              <div class="yx-actions">
                <button class="yx-btn yx-btn-danger" id="yx-ban-btn" type="button">Ban User</button>
                <button class="yx-btn yx-btn-primary" id="yx-unban-btn" type="button">Unban User</button>
                <button class="yx-btn" id="yx-save-reason-btn" type="button">Update Reason Only</button>
                <button class="yx-btn" id="yx-load-profiles-btn" type="button">Load Profiles</button>
              </div>
              <div class="yx-table-wrap">
                <table class="yx-table">
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>Role</th>
                      <th>MFA</th>
                      <th>Banned</th>
                      <th>Reason</th>
                      <th>UUID</th>
                    </tr>
                  </thead>
                  <tbody id="yx-profiles-tbody">
                    <tr><td colspan="6">No profiles loaded yet.</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section class="yx-card" id="yx-community-card" data-social-view>
              <h2>Community Links</h2>
              <p class="yx-sub">Social community hubs and Nobel SMP server address.</p>
              <div class="yx-actions" id="yx-community-links"></div>
            </section>

            <main id="yx-noclip-page" class="yx-hidden">
              <section class="yx-card yx-noclip-shell">
                <div class="yx-noclip-banner">
                  <div>
                    <h2 class="yx-noclip-title">NoClip Horror</h2>
                    <p class="yx-sub">Dedicated horror hub — isolated from the main Social Discord and server links.</p>
                  </div>
                  <a
                    class="yx-btn yx-btn-primary"
                    href="${NOCLIP_DISCORD_URL}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NoClip Discord
                  </a>
                </div>
                <section class="yx-card" id="yx-noclip-roblox-area">
                  <h2>Roblox</h2>
                  <p class="yx-coming-soon">Coming soon...</p>
                </section>
              </section>
            </main>

            <section class="yx-card" data-social-view>
              <h2>Diagnostics Log</h2>
              <pre class="yx-log" id="yx-log">Ready.</pre>
            </section>
          </div>
        `;
      }

      function renderCommunityLinks() {
        const container = document.getElementById("yx-community-links");
        if (!container) return;

        container.innerHTML = YEXTRAS_COMMUNITY_LINKS.map((item) => {
          const safeLabel = escapeHtml(item.label);
          const safeNote = escapeHtml(item.note);
          if (item.copyValue) {
            const safeIp = escapeHtml(item.copyValue);
            return `<button type="button" class="yx-btn yx-btn-primary" data-copy-ip="${safeIp}" title="${safeNote}">${safeLabel}: ${safeIp}</button>`;
          }
          return `<a class="yx-btn" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" title="${safeNote}">${safeLabel}</a>`;
        }).join("");

        container.querySelectorAll("[data-copy-ip]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const ip = btn.getAttribute("data-copy-ip") || "";
            try {
              await navigator.clipboard.writeText(ip);
              writeLog({ ok: true, stage: "copy_server_ip", ip });
            } catch (err) {
              writeLog(formatError(err, "copy_server_ip"));
            }
          });
        });
      }

      let currentRole = "guest";

      export function setYextrasRoute(route = "social") {
        const isNoclip = route === "noclip";
        document.querySelectorAll("[data-social-view]").forEach((el) => {
          if (el.id === "admin") {
            const isStaff = currentRole === "owner" || currentRole === "moderator";
            el.classList.toggle("yx-hidden", isNoclip || !isStaff);
            return;
          }
          el.classList.toggle("yx-hidden", isNoclip);
        });
        document.getElementById("yx-noclip-page")?.classList.toggle("yx-hidden", !isNoclip);
        document.getElementById("yx-nav-social")?.classList.toggle("yx-tab-active", !isNoclip);
        document.getElementById("yx-nav-noclip")?.classList.toggle("yx-tab-active", isNoclip);
        const nextHash = isNoclip ? "#/noclip" : "#/social";
        if (window.location.hash !== nextHash) {
          history.replaceState(null, "", nextHash);
        }
      }

      export async function loadProfilesTable() {
        const tbody = document.getElementById("yx-profiles-tbody");
        try {
          const { data, error } = await supabase
            .from("profiles")
            .select("id, username, role, mfa_enabled, is_banned, ban_reason")
            .order("username", { ascending: true });
          if (error) {
            const formatted = formatError(error, "load_profiles_table");
            writeLog(formatted);
            return formatted;
          }
          if (tbody) {
            tbody.innerHTML = !data?.length
              ? `<tr><td colspan="6">No rows returned.</td></tr>`
              : data
                  .map(
                    (row) => `
                      <tr>
                        <td>${escapeHtml(row.username || "")}</td>
                        <td>${escapeHtml(row.role || "member")}</td>
                        <td>${row.mfa_enabled ? "yes" : "no"}</td>
                        <td>${row.is_banned ? "yes" : "no"}</td>
                        <td>${escapeHtml(row.ban_reason || "")}</td>
                        <td><code>${escapeHtml(row.id)}</code></td>
                      </tr>
                    `
                  )
                  .join("");
          }
          const result = { ok: true, stage: "load_profiles_table", count: data?.length ?? 0 };
          writeLog(result);
          return result;
        } catch (err) {
          const formatted = formatError(err, "load_profiles_table_fetch");
          writeLog(formatted);
          return formatted;
        }
      }

      export async function refreshSessionAndProfile() {
        const statusEl = document.getElementById("yx-status-text");
        const summaryEl = document.getElementById("yx-profile-summary");
        const adminEl = document.getElementById("admin");
        const usernameInput = document.getElementById("yx-display-username");
        const isNoclip = window.location.hash === "#/noclip";

        try {
          const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
          if (sessionError) {
            const formatted = formatError(sessionError, "get_session");
            if (statusEl) statusEl.textContent = "Session error.";
            writeLog(formatted);
            return formatted;
          }

          const user = sessionData.session?.user ?? null;
          if (!user) {
            currentRole = "guest";
            adminEl?.classList.add("yx-hidden");
            if (statusEl) statusEl.textContent = "Signed out.";
            if (summaryEl) summaryEl.textContent = "No active session.";
            setBadges({ role: "guest" });
            return { ok: true, authenticated: false };
          }

          const { data: profile, error: profileError } = await supabase
            .from("profiles")
            .select("id, username, role, mfa_enabled, is_banned, ban_reason")
            .eq("id", user.id)
            .maybeSingle();
          if (profileError) {
            const formatted = formatError(profileError, "load_profile");
            if (statusEl) statusEl.textContent = "Profile query failed.";
            writeLog(formatted);
            return formatted;
          }

          currentRole = profile?.role || "member";
          const isStaff = currentRole === "owner" || currentRole === "moderator";
          adminEl?.classList.toggle("yx-hidden", isNoclip || !isStaff);

          if (statusEl) statusEl.textContent = `Connected as ${user.email}`;
          if (summaryEl) {
            summaryEl.textContent = `User: ${profile?.username || "member"} | Role: ${currentRole} | ID: ${user.id}`;
          }
          if (usernameInput && profile?.username) {
            usernameInput.value = profile.username;
          }

          setBadges({
            role: currentRole,
            mfa: Boolean(profile?.mfa_enabled),
            banned: Boolean(profile?.is_banned),
            reason: profile?.ban_reason || ""
          });

          if (isStaff) {
            await loadProfilesTable();
          }

          const state = { ok: true, stage: "session_loaded", userId: user.id, profile };
          writeLog(state);
          return state;
        } catch (err) {
          const formatted = formatError(err, "session_fetch");
          if (statusEl) statusEl.textContent = "Failed to fetch from Supabase.";
          writeLog(formatted);
          return formatted;
        }
      }

      export async function setUserBan(targetUserId, banned, reason = "") {
        if (!targetUserId) {
          const res = { ok: false, stage: "validation", error: "Target user UUID is required." };
          writeLog(res);
          return res;
        }
        try {
          const { error } = await supabase.rpc("set_user_ban", {
            target_user_id: targetUserId,
            banned: Boolean(banned),
            reason: banned ? reason : ""
          });
          if (error) {
            const formatted = formatError(error, "rpc_set_user_ban");
            writeLog(formatted);
            return formatted;
          }
          await loadProfilesTable();
          const res = { ok: true, stage: "rpc_set_user_ban", targetUserId, banned: Boolean(banned), reason };
          writeLog(res);
          return res;
        } catch (err) {
          const formatted = formatError(err, "rpc_fetch");
          writeLog(formatted);
          return formatted;
        }
      }

      export async function updateBanReason(targetUserId, reason = "") {
        if (!targetUserId) {
          const res = { ok: false, stage: "validation", error: "Target user UUID is required." };
          writeLog(res);
          return res;
        }
        try {
          const { error } = await supabase.from("profiles").update({ ban_reason: reason }).eq("id", targetUserId);
          if (error) {
            const formatted = formatError(error, "update_ban_reason");
            writeLog(formatted);
            return formatted;
          }
          await loadProfilesTable();
          const res = { ok: true, stage: "update_ban_reason", targetUserId, reason };
          writeLog(res);
          return res;
        } catch (err) {
          const formatted = formatError(err, "update_ban_reason_fetch");
          writeLog(formatted);
          return formatted;
        }
      }

      export async function signOutAllSessions() {
        try {
          const { error } = await supabase.auth.signOut({ scope: "global" });
          if (error) {
            const formatted = formatError(error, "signout_global");
            writeLog(formatted);
            return formatted;
          }
          await refreshSessionAndProfile();
          const res = { ok: true, stage: "signout_global" };
          writeLog(res);
          return res;
        } catch (err) {
          const formatted = formatError(err, "signout_global_fetch");
          writeLog(formatted);
          return formatted;
        }
      }

      function wireEvents() {
        document.getElementById("yx-nav-social")?.addEventListener("click", () => setYextrasRoute("social"));
        document.getElementById("yx-nav-noclip")?.addEventListener("click", () => setYextrasRoute("noclip"));

        document.getElementById("yx-signup-btn")?.addEventListener("click", async () => {
          const email = document.getElementById("yx-email")?.value?.trim() || "";
          const password = document.getElementById("yx-password")?.value || "";
          const username = document.getElementById("yx-username")?.value?.trim() || "member";
          try {
            const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username } } });
            if (error) return writeLog(formatError(error, "signup"));
            writeLog({ ok: true, stage: "signup", userId: data.user?.id || null, needsEmailConfirm: !data.session });
            await refreshSessionAndProfile();
          } catch (err) {
            writeLog(formatError(err, "signup_fetch"));
          }
        });

        document.getElementById("yx-signin-btn")?.addEventListener("click", async () => {
          const email = document.getElementById("yx-email")?.value?.trim() || "";
          const password = document.getElementById("yx-password")?.value || "";
          try {
            const { data, error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) return writeLog(formatError(error, "signin"));
            writeLog({ ok: true, stage: "signin", userId: data.user?.id || null });
            await refreshSessionAndProfile();
          } catch (err) {
            writeLog(formatError(err, "signin_fetch"));
          }
        });

        document.getElementById("yx-signout-btn")?.addEventListener("click", async () => {
          try {
            const { error } = await supabase.auth.signOut();
            if (error) return writeLog(formatError(error, "signout"));
            writeLog({ ok: true, stage: "signout" });
            await refreshSessionAndProfile();
          } catch (err) {
            writeLog(formatError(err, "signout_fetch"));
          }
        });

        document.getElementById("yx-signout-all-btn")?.addEventListener("click", signOutAllSessions);
        document.getElementById("yx-refresh-btn")?.addEventListener("click", refreshSessionAndProfile);

        document.getElementById("yx-save-profile-btn")?.addEventListener("click", async () => {
          const nextUsername = document.getElementById("yx-display-username")?.value?.trim() || "";
          try {
            const { data: sessionData } = await supabase.auth.getSession();
            const userId = sessionData.session?.user?.id;
            if (!userId) return writeLog({ ok: false, stage: "save_profile", error: "Not signed in." });
            const { error } = await supabase.from("profiles").update({ username: nextUsername }).eq("id", userId);
            if (error) return writeLog(formatError(error, "save_profile"));
            writeLog({ ok: true, stage: "save_profile", username: nextUsername });
            await refreshSessionAndProfile();
          } catch (err) {
            writeLog(formatError(err, "save_profile_fetch"));
          }
        });

        document.getElementById("yx-ping-btn")?.addEventListener("click", async () => {
          try {
            const res = await fetch(`${SUPABASE_URL}/auth/v1/health`, { headers: { apikey: SUPABASE_ANON_KEY } });
            const text = await res.text();
            writeLog({ ok: res.ok, stage: "auth_health", status: res.status, body: text });
          } catch (err) {
            writeLog(formatError(err, "auth_health_fetch"));
          }
        });

        document.getElementById("yx-ban-btn")?.addEventListener("click", () => {
          const targetId = document.getElementById("yx-target-id")?.value?.trim() || "";
          const reason = document.getElementById("yx-ban-reason")?.value?.trim() || "";
          setUserBan(targetId, true, reason);
        });

        document.getElementById("yx-unban-btn")?.addEventListener("click", () => {
          const targetId = document.getElementById("yx-target-id")?.value?.trim() || "";
          setUserBan(targetId, false, "");
        });

        document.getElementById("yx-save-reason-btn")?.addEventListener("click", () => {
          const targetId = document.getElementById("yx-target-id")?.value?.trim() || "";
          const reason = document.getElementById("yx-ban-reason")?.value?.trim() || "";
          updateBanReason(targetId, reason);
        });

        document.getElementById("yx-load-profiles-btn")?.addEventListener("click", loadProfilesTable);

        window.addEventListener("hashchange", () => {
          setYextrasRoute(window.location.hash === "#/noclip" ? "noclip" : "social");
        });
      }

      renderShell();
      renderCommunityLinks();
      wireEvents();
      setYextrasRoute(window.location.hash === "#/noclip" ? "noclip" : "social");

      supabase.auth.onAuthStateChange(() => {
        refreshSessionAndProfile();
      });

      refreshSessionAndProfile();

      globalThis.YextrasPortal = {
        supabase,
        refreshSessionAndProfile,
        loadProfilesTable,
        setUserBan,
        updateBanReason,
        signOutAllSessions,
        setYextrasRoute,
        NOCLIP_DISCORD_URL
      };
    </script>
  </body>
</html>
