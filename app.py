<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Yextras — Multiplayer Portal</title>
    <style>
        :root {
            --page-bg: #07090f;
            --card-bg: #0e1320;
            --card-border: #1e273d;
            --text-main: #f4f7fb;
            --text-muted: #9aa6bd;
            --accent-line: #3b82f6;
        }
        body.theme-obsidian {
            --page-bg: #060608;
            --card-bg: #0d0e12;
            --card-border: #20232b;
            --accent-line: #64748b;
        }
        body.theme-midnight {
            --page-bg: #050b14;
            --card-bg: #0b1626;
            --card-border: #1a304d;
            --accent-line: #38bdf8;
        }
        body.theme-slate {
            --page-bg: #101318;
            --card-bg: #181d25;
            --card-border: #2b3340;
            --accent-line: #cbd5e1;
        }
        * { box-sizing: border-box; }
        body {
            margin: 0;
            padding: 28px 18px;
            font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: var(--page-bg);
            color: var(--text-main);
            min-height: 100vh;
        }
        .container {
            max-width: 1080px;
            margin: 0 auto;
        }
        .topbar {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            padding: 20px 24px;
            background: var(--card-bg);
            border: 1px solid var(--card-border);
            border-radius: 14px;
            margin-bottom: 22px;
        }
        .brand {
            font-size: 24px;
            font-weight: 800;
            letter-spacing: 0.4px;
            margin: 0;
        }
        .tagline {
            margin: 4px 0 0;
            font-size: 13px;
            color: var(--text-muted);
        }
        .nav {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }
        .nav button {
            width: auto;
            margin-top: 0;
            font-size: 13px;
            font-weight: 700;
            padding: 9px 14px;
            border-radius: 8px;
            background: #000000;
            color: #ffffff;
            border: 1px solid #2c3548;
            cursor: pointer;
        }
        .nav button.active {
            background: #ffffff;
            color: #000000;
            border-color: #ffffff;
        }
        .grid-2 {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 20px;
        }
        .card {
            background: var(--card-bg);
            border: 1px solid var(--card-border);
            border-top: 3px solid var(--accent-line);
            border-radius: 14px;
            padding: 22px;
            margin-bottom: 20px;
        }
        .card h2, .card h3 {
            margin: 0 0 10px;
        }
        .muted {
            color: var(--text-muted);
            font-size: 14px;
            line-height: 1.55;
            margin: 0 0 14px;
        }
        label {
            display: block;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            color: var(--text-muted);
            margin: 12px 0 6px;
        }
        input, select {
            width: 100%;
            padding: 11px 13px;
            border-radius: 8px;
            border: 1px solid var(--card-border);
            background: var(--page-bg);
            color: var(--text-main);
            font-size: 14px;
        }
        /* STRICT BUTTON RULE: Only #000000 (white text) or #ffffff (black text) */
        .btn, button {
            display: inline-block;
            width: 100%;
            padding: 11px 16px;
            margin-top: 10px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 700;
            text-align: center;
            text-decoration: none;
            cursor: pointer;
            border: 1px solid #ffffff;
        }
        .btn-black, button.btn-black {
            background: #000000;
            color: #ffffff;
            border-color: #ffffff;
        }
        .btn-white, button.btn-white {
            background: #ffffff;
            color: #000000;
            border-color: #000000;
        }
        .badge {
            display: inline-block;
            padding: 3px 9px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 800;
            background: #ffffff;
            color: #000000;
            margin-left: 8px;
            vertical-align: middle;
        }
        .sub-panel {
            margin-top: 12px;
            padding: 14px;
            border-radius: 10px;
            border: 1px solid var(--card-border);
            background: var(--page-bg);
        }
        .ip-box {
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            background: #000000;
            color: #ffffff;
            border: 1px solid #ffffff;
            padding: 12px 14px;
            border-radius: 8px;
            font-size: 15px;
            font-weight: 700;
        }
        .danger-note {
            margin-top: 18px;
            padding-top: 14px;
            border-top: 1px solid var(--card-border);
        }
        .page-view {
            display: none;
        }
        .page-view.active {
            display: block;
        }
        .notice {
            padding: 10px 12px;
            border-radius: 8px;
            border: 1px solid var(--card-border);
            background: var(--page-bg);
            color: var(--text-muted);
            font-size: 13px;
            margin-bottom: 14px;
        }
    </style>
</head>
<body class="theme-obsidian">
<div class="container">
    <header class="topbar">
        <div>
            <h1 class="brand">Yextras</h1>
            <p class="tagline">Multiplayer Portal &amp; Community Hub</p>
        </div>
        <nav class="nav" aria-label="Primary Navigation">
            <button type="button" data-page="home" class="active" onclick="showPage('home')">Home</button>
            <button type="button" data-page="minecraft" onclick="showPage('minecraft')">Minecraft Server</button>
            <button type="button" data-page="team" onclick="showPage('team')">Team</button>
            <button type="button" data-page="about" onclick="showPage('about')">About</button>
            <button type="button" data-page="settings" onclick="showPage('settings')">Settings</button>
        </nav>
    </header>

    <!-- HOME PAGE -->
    <main id="page-home" class="page-view active">
        <div class="grid-2">
            <div>
                <section class="card">
                    <h2>Community &amp; Socials</h2>
                    <p class="muted">Jump into official announcements, voice chats, and video uploads.</p>
                    <a class="btn btn-white" href="https://discord.gg/2NhnGTUt9" target="_blank" rel="noopener">Official Discord</a>
                    <a class="btn btn-black" href="https://youtube.com/@UnstablePlays" target="_blank" rel="noopener">YouTube Channel</a>
                </section>

                <section class="card">
                    <h3>Featured Project: UnitySMP</h3>
                    <p class="muted">
                        Minecraft Java Edition (v1.21.11) multiplayer server featuring Skyblock, Skygen,
                        Bed Wars, and custom plugins.
                    </p>
                    <button type="button" class="btn-white" onclick="showPage('minecraft')">View Server Details</button>
                </section>
            </div>

            <div>
                <!-- LOGGED OUT VIEW -->
                <div id="auth-logged-out">
                    <section class="card">
                        <h3>Log In</h3>
                        <label for="login-user">Username</label>
                        <input id="login-user" type="text" autocomplete="username" placeholder="Your username">
                        <label for="login-pass">Password</label>
                        <input id="login-pass" type="password" autocomplete="current-password" placeholder="Your password">
                        <button class="btn-white" type="button" onclick="handleLogin()">Log In</button>

                        <div id="login-2fa-box" class="sub-panel" style="display:none;">
                            <p class="muted">Demo 2FA code generated (shown in alert / console since GitHub Pages has no SMTP).</p>
                            <label for="login-2fa-code">6-Digit Code</label>
                            <input id="login-2fa-code" type="text" maxlength="6" placeholder="123456">
                            <button class="btn-black" type="button" onclick="handleVerifyLogin2FA()">Verify Code</button>
                        </div>
                    </section>

                    <section class="card">
                        <h3>Create Account</h3>
                        <p class="muted">The first registered account automatically receives the Owner role. Accounts are saved in your browser's localStorage for GitHub Pages.</p>
                        <label for="signup-user">Username</label>
                        <input id="signup-user" type="text" autocomplete="username" placeholder="Choose username">
                        <label for="signup-email">Email</label>
                        <input id="signup-email" type="email" autocomplete="email" placeholder="you@example.com">
                        <label for="signup-pass">Password</label>
                        <input id="signup-pass" type="password" autocomplete="new-password" placeholder="Create password">
                        <button class="btn-black" type="button" onclick="handleSignup()">Sign Up</button>
                    </section>
                </div>

                <!-- LOGGED IN VIEW -->
                <div id="auth-logged-in" style="display:none;">
                    <section class="card">
                        <h3>
                            Welcome, <span id="welcome-username"></span>
                            <span id="owner-badge" class="badge" style="display:none;">[Owner]</span>
                        </h3>
                        <p class="muted">Signed in to your Yextras account.</p>
                        <button class="btn-black" type="button" onclick="handleLogout()">Log Out</button>

                        <div class="sub-panel">
                            <h3>Account Settings</h3>

                            <label for="rename-input">Rename Username</label>
                            <input id="rename-input" type="text" placeholder="New username">
                            <button class="btn-white" type="button" onclick="handleRename()">Save Username</button>

                            <label for="email-input">Change Email</label>
                            <input id="email-input" type="email" placeholder="New email address">
                            <button class="btn-black" type="button" onclick="handleSendEmailCode()">Send 6-Digit Code</button>

                            <div id="email-verify-box" class="sub-panel" style="display:none;">
                                <label for="email-code-input">Verification Code</label>
                                <input id="email-code-input" type="text" maxlength="6" placeholder="123456">
                                <button class="btn-white" type="button" onclick="handleConfirmEmail()">Confirm Email</button>
                            </div>

                            <label for="old-pass-input">Current Password</label>
                            <input id="old-pass-input" type="password" placeholder="Current password">
                            <label for="new-pass-input">New Password</label>
                            <input id="new-pass-input" type="password" placeholder="New password">
                            <button class="btn-black" type="button" onclick="handlePasswordChange()">Update Password</button>

                            <label>Two-Factor Email Security (2FA)</label>
                            <p class="muted">Status: <strong id="mfa-status-text">Disabled</strong></p>
                            <button id="mfa-toggle-btn" class="btn-white" type="button" onclick="handleToggleMFA()">Enable 2FA</button>

                            <div class="danger-note">
                                <button class="btn-black" type="button" onclick="handleDeleteAccount()">Delete Account</button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </main>

    <!-- MINECRAFT PAGE -->
    <section id="page-minecraft" class="page-view">
        <div class="card">
            <h2>UnitySMP — Minecraft Server</h2>
            <p class="muted">Java Edition (v1.21.11) multiplayer server with Skyblock, Skygen, Bed Wars, and custom plugins.</p>
            <label>Connection Address</label>
            <div class="ip-box">play.unitysmp.internal</div>
            <div class="sub-panel">
                <h3>Included Modes &amp; Features</h3>
                <p class="muted">Skyblock progression, Skygen economy, Bed Wars arenas, and custom server utilities.</p>
            </div>
            <button type="button" class="btn-white" onclick="showPage('home')">Back to Home</button>
        </div>
    </section>

    <!-- TEAM PAGE -->
    <section id="page-team" class="page-view">
        <div class="card">
            <h2>Yextras Team</h2>
            <div class="sub-panel">
                <h3>Mohamed (Glitch King / GK)</h3>
                <p class="muted">Sole Creator, Owner &amp; Lead Administrator</p>
            </div>
            <button type="button" class="btn-black" onclick="showPage('home')">Back to Home</button>
        </div>
    </section>

    <!-- ABOUT PAGE -->
    <section id="page-about" class="page-view">
        <div class="card">
            <h2>About Yextras</h2>
            <p class="muted">
                Yextras is a gaming portal built around community hubs, creator channels, and the UnitySMP
                Minecraft Java Edition (v1.21.11) experience.
            </p>
            <p class="muted">
                It pairs a modular card layout with account management, demo 2FA, theme switching,
                and strict black-and-white button controls — hosted statically on GitHub Pages.
            </p>
            <button type="button" class="btn-white" onclick="showPage('home')">Back to Home</button>
        </div>
    </section>

    <!-- SETTINGS PAGE -->
    <section id="page-settings" class="page-view">
        <div class="card">
            <h2>Portal Settings</h2>
            <p class="muted">Customize page and card surface themes while keeping buttons strictly black or white.</p>
            <label for="theme-select">Surface Theme</label>
            <select id="theme-select" onchange="applyPortalTheme(this.value)">
                <option value="theme-obsidian">Obsidian Dark</option>
                <option value="theme-midnight">Midnight Blue</option>
                <option value="theme-slate">Slate Carbon</option>
            </select>
            <div class="sub-panel">
                <h3>Security Status</h3>
                <p class="muted">
                    Session: <strong id="settings-session-user">Guest</strong><br>
                    Role: <strong id="settings-session-role">visitor</strong><br>
                    Email 2FA: <strong id="settings-session-mfa">Disabled</strong>
                </p>
            </div>
            <button type="button" class="btn-black" onclick="showPage('home')">Back to Home</button>
        </div>
    </section>
</div>

<script>
    const THEME_KEY = "yextras_portal_theme";
    const USERS_KEY = "yextras_users_db";
    const SESSION_KEY = "yextras_current_user";

    let pending2FA = null;
    let pendingEmail = null;

    function loadUsers() {
        try {
            return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
        } catch {
            return {};
        }
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function getCurrentUser() {
        return localStorage.getItem(SESSION_KEY) || "";
    }

    function setCurrentUser(username) {
        if (username) localStorage.setItem(SESSION_KEY, username);
        else localStorage.removeItem(SESSION_KEY);
    }

    function applyPortalTheme(themeName) {
        const allowed = ["theme-obsidian", "theme-midnight", "theme-slate"];
        const chosen = allowed.includes(themeName) ? themeName : "theme-obsidian";
        document.body.classList.remove(...allowed);
        document.body.classList.add(chosen);
        localStorage.setItem(THEME_KEY, chosen);
        const selector = document.getElementById("theme-select");
        if (selector) selector.value = chosen;
    }

    function showPage(pageName) {
        const valid = ["home", "minecraft", "team", "about", "settings"];
        const target = valid.includes(pageName) ? pageName : "home";
        document.querySelectorAll(".page-view").forEach(el => {
            el.classList.toggle("active", el.id === `page-${target}`);
        });
        document.querySelectorAll(".nav button").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.page === target);
        });
        location.hash = target;
    }

    function renderAuthUI() {
        const username = getCurrentUser();
        const users = loadUsers();
        const userObj = username ? users[username] : null;

        const loggedOutEl = document.getElementById("auth-logged-out");
        const loggedInEl = document.getElementById("auth-logged-in");

        if (userObj) {
            loggedOutEl.style.display = "none";
            loggedInEl.style.display = "block";
            document.getElementById("welcome-username").textContent = username;
            document.getElementById("owner-badge").style.display = userObj.role === "owner" ? "inline-block" : "none";
            const mfa = Boolean(userObj.mfa_enabled);
            document.getElementById("mfa-status-text").textContent = mfa ? "Enabled" : "Disabled";
            document.getElementById("mfa-toggle-btn").textContent = mfa ? "Disable 2FA" : "Enable 2FA";

            document.getElementById("settings-session-user").textContent = username;
            document.getElementById("settings-session-role").textContent = userObj.role;
            document.getElementById("settings-session-mfa").textContent = mfa ? "Enabled" : "Disabled";
        } else {
            loggedOutEl.style.display = "block";
            loggedInEl.style.display = "none";
            document.getElementById("settings-session-user").textContent = "Guest";
            document.getElementById("settings-session-role").textContent = "visitor";
            document.getElementById("settings-session-mfa").textContent = "Disabled";
        }
    }

    function gen6() {
        return String(Math.floor(100000 + Math.random() * 900000));
    }

    function handleSignup() {
        const username = document.getElementById("signup-user").value.trim();
        const email = document.getElementById("signup-email").value.trim();
        const password = document.getElementById("signup-pass").value;

        if (!username || !email || !password) {
            alert("Username, email, and password are required.");
            return;
        }
        const users = loadUsers();
        if (users[username]) {
            alert("Username is already taken.");
            return;
        }
        const role = Object.keys(users).length === 0 ? "owner" : "member";
        users[username] = { email, password, mfa_enabled: false, role };
        saveUsers(users);
        setCurrentUser(username);
        alert(`Account '${username}' created (${role}).`);
        renderAuthUI();
    }

    function handleLogin() {
        const username = document.getElementById("login-user").value.trim();
        const password = document.getElementById("login-pass").value;
        const users = loadUsers();
        const userObj = users[username];

        if (!userObj || userObj.password !== password) {
            alert("Invalid username or password.");
            return;
        }
        if (userObj.mfa_enabled) {
            const code = gen6();
            pending2FA = { username, code };
            document.getElementById("login-2fa-box").style.display = "block";
            console.log("[Yextras Demo 2FA Code]", code);
            alert(`Demo 2FA code for ${userObj.email}: ${code}`);
            return;
        }
        setCurrentUser(username);
        alert(`Welcome back, ${username}.`);
        renderAuthUI();
    }

    function handleVerifyLogin2FA() {
        const code = document.getElementById("login-2fa-code").value.trim();
        if (!pending2FA || pending2FA.code !== code) {
            alert("Invalid 6-digit code.");
            return;
        }
        setCurrentUser(pending2FA.username);
        pending2FA = null;
        document.getElementById("login-2fa-box").style.display = "none";
        document.getElementById("login-2fa-code").value = "";
        alert("2FA verified.");
        renderAuthUI();
    }

    function handleLogout() {
        setCurrentUser("");
        renderAuthUI();
    }

    function handleRename() {
        const oldName = getCurrentUser();
        const newName = document.getElementById("rename-input").value.trim();
        const users = loadUsers();
        if (!oldName || !newName || users[newName]) {
            alert("Invalid or duplicate username.");
            return;
        }
        users[newName] = users[oldName];
        delete users[oldName];
        saveUsers(users);
        setCurrentUser(newName);
        document.getElementById("rename-input").value = "";
        alert(`Renamed to ${newName}.`);
        renderAuthUI();
    }

    function handleSendEmailCode() {
        const email = document.getElementById("email-input").value.trim();
        if (!email) {
            alert("Email is required.");
            return;
        }
        const code = gen6();
        pendingEmail = { email, code };
        document.getElementById("email-verify-box").style.display = "block";
        console.log("[Yextras Demo Email Code]", code);
        alert(`Demo verification code for ${email}: ${code}`);
    }

    function handleConfirmEmail() {
        const username = getCurrentUser();
        const code = document.getElementById("email-code-input").value.trim();
        if (!pendingEmail || pendingEmail.code !== code) {
            alert("Invalid verification code.");
            return;
        }
        const users = loadUsers();
        if (users[username]) {
            users[username].email = pendingEmail.email;
            saveUsers(users);
        }
        pendingEmail = null;
        document.getElementById("email-verify-box").style.display = "none";
        document.getElementById("email-code-input").value = "";
        document.getElementById("email-input").value = "";
        alert("Email updated.");
        renderAuthUI();
    }

    function handlePasswordChange() {
        const username = getCurrentUser();
        const currentPass = document.getElementById("old-pass-input").value;
        const newPass = document.getElementById("new-pass-input").value;
        const users = loadUsers();
        if (!users[username] || users[username].password !== currentPass) {
            alert("Current password is incorrect.");
            return;
        }
        if (!newPass) {
            alert("New password cannot be empty.");
            return;
        }
        users[username].password = newPass;
        saveUsers(users);
        document.getElementById("old-pass-input").value = "";
        document.getElementById("new-pass-input").value = "";
        alert("Password updated.");
    }

    function handleToggleMFA() {
        const username = getCurrentUser();
        const users = loadUsers();
        if (!users[username]) return;
        users[username].mfa_enabled = !users[username].mfa_enabled;
        saveUsers(users);
        renderAuthUI();
    }

    function handleDeleteAccount() {
        if (!confirm("Delete your account permanently?")) return;
        const username = getCurrentUser();
        const users = loadUsers();
        delete users[username];
        saveUsers(users);
        setCurrentUser("");
        renderAuthUI();
        alert("Account deleted.");
    }

    // Boot
    applyPortalTheme(localStorage.getItem(THEME_KEY) || "theme-obsidian");
    renderAuthUI();
    const initialHash = location.hash.replace("#", "");
    if (initialHash) showPage(initialHash);
</script>
</body>
</html>
