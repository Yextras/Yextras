<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Yextras — Multiplayer Portal (PyScript)</title>
    <link rel="stylesheet" href="https://pyscript.net/releases/2024.11.1/core.css">
    <script type="module" src="https://pyscript.net/releases/2024.11.1/core.js"></script>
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
        .container { max-width: 1080px; margin: 0 auto; }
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
        .brand { font-size: 24px; font-weight: 800; letter-spacing: 0.4px; margin: 0; }
        .tagline { margin: 4px 0 0; font-size: 13px; color: var(--text-muted); }
        .nav { display: flex; flex-wrap: wrap; gap: 10px; }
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
        .nav button.active { background: #ffffff; color: #000000; border-color: #ffffff; }
        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; }
        .card {
            background: var(--card-bg);
            border: 1px solid var(--card-border);
            border-top: 3px solid var(--accent-line);
            border-radius: 14px;
            padding: 22px;
            margin-bottom: 20px;
        }
        .card h2, .card h3 { margin: 0 0 10px; }
        .muted { color: var(--text-muted); font-size: 14px; line-height: 1.55; margin: 0 0 14px; }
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
        .btn-black, button.btn-black { background: #000000; color: #ffffff; border-color: #ffffff; }
        .btn-white, button.btn-white { background: #ffffff; color: #000000; border-color: #000000; }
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
        .danger-note { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--card-border); }
        .page-view { display: none; }
        .page-view.active { display: block; }
        .status-bar {
            font-size: 12px;
            color: var(--text-muted);
            margin-bottom: 14px;
        }
    </style>
</head>
<body class="theme-obsidian">
<div class="container">
    <div id="py-status" class="status-bar">Loading browser Python (PyScript)...</div>

    <header class="topbar">
        <div>
            <h1 class="brand">Yextras</h1>
            <p class="tagline">Multiplayer Portal &amp; Community Hub (Browser Python)</p>
        </div>
        <nav class="nav" aria-label="Primary Navigation">
            <button type="button" data-page="home" class="active" py-click="nav_home">Home</button>
            <button type="button" data-page="minecraft" py-click="nav_minecraft">Minecraft Server</button>
            <button type="button" data-page="team" py-click="nav_team">Team</button>
            <button type="button" data-page="about" py-click="nav_about">About</button>
            <button type="button" data-page="settings" py-click="nav_settings">Settings</button>
        </nav>
    </header>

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
                    <p class="muted">Minecraft Java Edition (v1.21.11) multiplayer server featuring Skyblock, Skygen, Bed Wars, and custom plugins.</p>
                    <button type="button" class="btn-white" py-click="nav_minecraft">View Server Details</button>
                </section>
            </div>

            <div>
                <div id="auth-logged-out">
                    <section class="card">
                        <h3>Log In</h3>
                        <label for="login-user">Username</label>
                        <input id="login-user" type="text" autocomplete="username" placeholder="Your username">
                        <label for="login-pass">Password</label>
                        <input id="login-pass" type="password" autocomplete="current-password" placeholder="Your password">
                        <button class="btn-white" type="button" py-click="handle_login">Log In</button>

                        <div id="login-2fa-box" class="sub-panel" style="display:none;">
                            <p class="muted">Demo 2FA code shown in alert/console (no SMTP on GitHub Pages).</p>
                            <label for="login-2fa-code">6-Digit Code</label>
                            <input id="login-2fa-code" type="text" maxlength="6" placeholder="123456">
                            <button class="btn-black" type="button" py-click="handle_verify_login_2fa">Verify Code</button>
                        </div>
                    </section>

                    <section class="card">
                        <h3>Create Account</h3>
                        <p class="muted">First registered account receives [Owner]. Stored in browser localStorage.</p>
                        <label for="signup-user">Username</label>
                        <input id="signup-user" type="text" autocomplete="username" placeholder="Choose username">
                        <label for="signup-email">Email</label>
                        <input id="signup-email" type="email" autocomplete="email" placeholder="you@example.com">
                        <label for="signup-pass">Password</label>
                        <input id="signup-pass" type="password" autocomplete="new-password" placeholder="Create password">
                        <button class="btn-black" type="button" py-click="handle_signup">Sign Up</button>
                    </section>
                </div>

                <div id="auth-logged-in" style="display:none;">
                    <section class="card">
                        <h3>
                            Welcome, <span id="welcome-username"></span>
                            <span id="owner-badge" class="badge" style="display:none;">[Owner]</span>
                        </h3>
                        <p class="muted">Signed in to your Yextras account.</p>
                        <button class="btn-black" type="button" py-click="handle_logout">Log Out</button>

                        <div class="sub-panel">
                            <h3>Account Settings</h3>

                            <label for="rename-input">Rename Username</label>
                            <input id="rename-input" type="text" placeholder="New username">
                            <button class="btn-white" type="button" py-click="handle_rename">Save Username</button>

                            <label for="email-input">Change Email</label>
                            <input id="email-input" type="email" placeholder="New email address">
                            <button class="btn-black" type="button" py-click="handle_send_email_code">Send 6-Digit Code</button>

                            <div id="email-verify-box" class="sub-panel" style="display:none;">
                                <label for="email-code-input">Verification Code</label>
                                <input id="email-code-input" type="text" maxlength="6" placeholder="123456">
                                <button class="btn-white" type="button" py-click="handle_confirm_email">Confirm Email</button>
                            </div>

                            <label for="old-pass-input">Current Password</label>
                            <input id="old-pass-input" type="password" placeholder="Current password">
                            <label for="new-pass-input">New Password</label>
                            <input id="new-pass-input" type="password" placeholder="New password">
                            <button class="btn-black" type="button" py-click="handle_password_change">Update Password</button>

                            <label>Two-Factor Email Security (2FA)</label>
                            <p class="muted">Status: <strong id="mfa-status-text">Disabled</strong></p>
                            <button id="mfa-toggle-btn" class="btn-white" type="button" py-click="handle_toggle_mfa">Enable 2FA</button>

                            <div class="danger-note">
                                <button class="btn-black" type="button" py-click="handle_delete_account">Delete Account</button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </main>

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
            <button type="button" class="btn-white" py-click="nav_home">Back to Home</button>
        </div>
    </section>

    <section id="page-team" class="page-view">
        <div class="card">
            <h2>Yextras Team</h2>
            <div class="sub-panel">
                <h3>Mohamed (Glitch King / GK)</h3>
                <p class="muted">Sole Creator, Owner &amp; Lead Administrator</p>
            </div>
            <button type="button" class="btn-black" py-click="nav_home">Back to Home</button>
        </div>
    </section>

    <section id="page-about" class="page-view">
        <div class="card">
            <h2>About Yextras</h2>
            <p class="muted">
                Yextras is a gaming portal built around community hubs, creator channels, and the UnitySMP
                Minecraft Java Edition (v1.21.11) experience.
            </p>
            <p class="muted">
                Runs directly on GitHub Pages using PyScript (browser Python) with strict black-and-white
                buttons and no Rules page.
            </p>
            <button type="button" class="btn-white" py-click="nav_home">Back to Home</button>
        </div>
    </section>

    <section id="page-settings" class="page-view">
        <div class="card">
            <h2>Portal Settings</h2>
            <p class="muted">Customize page and card surface themes while keeping buttons strictly black or white.</p>
            <label for="theme-select">Surface Theme</label>
            <select id="theme-select" py-change="handle_theme_change">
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
            <button type="button" class="btn-black" py-click="nav_home">Back to Home</button>
        </div>
    </section>
</div>

<script type="py">
import json
import random
from pyscript import document, window

THEME_KEY = "yextras_portal_theme"
USERS_KEY = "yextras_users_db"
SESSION_KEY = "yextras_current_user"
ALLOWED_THEMES = ("theme-obsidian", "theme-midnight", "theme-slate")
PAGES = ("home", "minecraft", "team", "about", "settings")

pending_2fa = None
pending_email = None


def load_users() -> dict:
    raw = window.localStorage.getItem(USERS_KEY)
    if not raw:
        return {}
    try:
        data = json.loads(raw)
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_users(users: dict) -> None:
    window.localStorage.setItem(USERS_KEY, json.dumps(users))


def get_current_user() -> str:
    return window.localStorage.getItem(SESSION_KEY) or ""


def set_current_user(username: str) -> None:
    if username:
        window.localStorage.setItem(SESSION_KEY, username)
    else:
        window.localStorage.removeItem(SESSION_KEY)


def gen6() -> str:
    return f"{random.randint(100000, 999999)}"


def apply_theme(theme_name: str) -> None:
    chosen = theme_name if theme_name in ALLOWED_THEMES else "theme-obsidian"
    body = document.body
    for t in ALLOWED_THEMES:
        body.classList.remove(t)
    body.classList.add(chosen)
    window.localStorage.setItem(THEME_KEY, chosen)
    select = document.getElementById("theme-select")
    if select:
        select.value = chosen


def show_page(page_name: str) -> None:
    target = page_name if page_name in PAGES else "home"
    for p in PAGES:
        view = document.getElementById(f"page-{p}")
        if view:
            if p == target:
                view.classList.add("active")
            else:
                view.classList.remove("active")
    for btn in document.querySelectorAll(".nav button"):
        if btn.getAttribute("data-page") == target:
            btn.classList.add("active")
        else:
            btn.classList.remove("active")
    window.location.hash = target


def render_auth_ui() -> None:
    username = get_current_user()
    users = load_users()
    user_obj = users.get(username) if username else None

    logged_out = document.getElementById("auth-logged-out")
    logged_in = document.getElementById("auth-logged-in")

    if user_obj:
        logged_out.style.display = "none"
        logged_in.style.display = "block"
        mfa = bool(user_obj.get("mfa_enabled", False))
        role = user_obj.get("role", "member")
        document.getElementById("welcome-username").textContent = username
        document.getElementById("owner-badge").style.display = "inline-block" if role == "owner" else "none"
        document.getElementById("mfa-status-text").textContent = "Enabled" if mfa else "Disabled"
        document.getElementById("mfa-toggle-btn").textContent = "Disable 2FA" if mfa else "Enable 2FA"
        document.getElementById("settings-session-user").textContent = username
        document.getElementById("settings-session-role").textContent = role
        document.getElementById("settings-session-mfa").textContent = "Enabled" if mfa else "Disabled"
    else:
        logged_out.style.display = "block"
        logged_in.style.display = "none"
        document.getElementById("settings-session-user").textContent = "Guest"
        document.getElementById("settings-session-role").textContent = "visitor"
        document.getElementById("settings-session-mfa").textContent = "Disabled"


def nav_home(event=None): show_page("home")
def nav_minecraft(event=None): show_page("minecraft")
def nav_team(event=None): show_page("team")
def nav_about(event=None): show_page("about")
def nav_settings(event=None): show_page("settings")


def handle_theme_change(event=None):
    select = document.getElementById("theme-select")
    if select:
        apply_theme(select.value)


def handle_signup(event=None):
    username = (document.getElementById("signup-user").value or "").strip()
    email = (document.getElementById("signup-email").value or "").strip()
    password = document.getElementById("signup-pass").value or ""
    if not username or not email or not password:
        window.alert("Username, email, and password are required.")
        return
    users = load_users()
    if username in users:
        window.alert("Username is already taken.")
        return
    role = "owner" if len(users) == 0 else "member"
    users[username] = {"email": email, "password": password, "mfa_enabled": False, "role": role}
    save_users(users)
    set_current_user(username)
    window.alert(f"Account '{username}' created ({role}).")
    render_auth_ui()


def handle_login(event=None):
    global pending_2fa
    username = (document.getElementById("login-user").value or "").strip()
    password = document.getElementById("login-pass").value or ""
    users = load_users()
    user_obj = users.get(username)
    if not user_obj or user_obj.get("password") != password:
        window.alert("Invalid username or password.")
        return
    if user_obj.get("mfa_enabled", False):
        code = gen6()
        pending_2fa = {"username": username, "code": code}
        document.getElementById("login-2fa-box").style.display = "block"
        print(f"[Yextras PyScript 2FA Code] {code}")
        window.alert(f"Demo 2FA code for {user_obj.get('email')}: {code}")
        return
    set_current_user(username)
    window.alert(f"Welcome back, {username}.")
    render_auth_ui()


def handle_verify_login_2fa(event=None):
    global pending_2fa
    code = (document.getElementById("login-2fa-code").value or "").strip()
    if not pending_2fa or pending_2fa.get("code") != code:
        window.alert("Invalid 6-digit code.")
        return
    set_current_user(pending_2fa["username"])
    pending_2fa = None
    document.getElementById("login-2fa-box").style.display = "none"
    document.getElementById("login-2fa-code").value = ""
    window.alert("2FA verified.")
    render_auth_ui()


def handle_logout(event=None):
    set_current_user("")
    render_auth_ui()


def handle_rename(event=None):
    old_name = get_current_user()
    new_name = (document.getElementById("rename-input").value or "").strip()
    users = load_users()
    if not old_name or not new_name or new_name in users:
        window.alert("Invalid or duplicate username.")
        return
    users[new_name] = users.pop(old_name)
    save_users(users)
    set_current_user(new_name)
    document.getElementById("rename-input").value = ""
    window.alert(f"Renamed to {new_name}.")
    render_auth_ui()


def handle_send_email_code(event=None):
    global pending_email
    email = (document.getElementById("email-input").value or "").strip()
    if not email:
        window.alert("Email is required.")
        return
    code = gen6()
    pending_email = {"email": email, "code": code}
    document.getElementById("email-verify-box").style.display = "block"
    print(f"[Yextras PyScript Email Code] {code}")
    window.alert(f"Demo verification code for {email}: {code}")


def handle_confirm_email(event=None):
    global pending_email
    username = get_current_user()
    code = (document.getElementById("email-code-input").value or "").strip()
    if not pending_email or pending_email.get("code") != code:
        window.alert("Invalid verification code.")
        return
    users = load_users()
    if username in users:
        users[username]["email"] = pending_email["email"]
        save_users(users)
    pending_email = None
    document.getElementById("email-verify-box").style.display = "none"
    document.getElementById("email-code-input").value = ""
    document.getElementById("email-input").value = ""
    window.alert("Email updated.")
    render_auth_ui()


def handle_password_change(event=None):
    username = get_current_user()
    cur = document.getElementById("old-pass-input").value or ""
    nxt = document.getElementById("new-pass-input").value or ""
    users = load_users()
    if not username or users.get(username, {}).get("password") != cur:
        window.alert("Current password is incorrect.")
        return
    if not nxt:
        window.alert("New password cannot be empty.")
        return
    users[username]["password"] = nxt
    save_users(users)
    document.getElementById("old-pass-input").value = ""
    document.getElementById("new-pass-input").value = ""
    window.alert("Password updated.")


def handle_toggle_mfa(event=None):
    username = get_current_user()
    users = load_users()
    if username not in users:
        return
    users[username]["mfa_enabled"] = not bool(users[username].get("mfa_enabled", False))
    save_users(users)
    render_auth_ui()


def handle_delete_account(event=None):
    if not window.confirm("Delete your account permanently?"):
        return
    username = get_current_user()
    users = load_users()
    users.pop(username, None)
    save_users(users)
    set_current_user("")
    render_auth_ui()
    window.alert("Account deleted.")


apply_theme(window.localStorage.getItem(THEME_KEY) or "theme-obsidian")
render_auth_ui()
initial_hash = (window.location.hash or "").lstrip("#")
if initial_hash in PAGES:
    show_page(initial_hash)
status = document.getElementById("py-status")
if status:
    status.textContent = "Browser Python (PyScript) ready."
</script>
</body>
</html>
