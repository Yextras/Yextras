from pathlib import Path

HTML_TEMPLATE = r"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Yextras — Portal</title>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <style>
    :root {
      --bg: #070709;
      --surface: #0f1014;
      --surface-2: #16181f;
      --border: #232630;
      --text: #f3f4f6;
      --muted: #9ca3af;
      --accent: #3b82f6;
      --accent-hover: #2563eb;
      --danger: #ef4444;
      --radius: 12px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(7, 7, 9, 0.88);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1.15rem;
      letter-spacing: -0.02em;
    }

    .brand-dot {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      background: var(--accent);
      box-shadow: 0 0 12px var(--accent);
    }

    nav {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .nav-btn {
      background: transparent;
      color: var(--muted);
      border: 1px solid transparent;
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .nav-btn:hover {
      color: var(--text);
      background: var(--surface);
    }

    .nav-btn.active {
      color: var(--text);
      background: var(--surface-2);
      border-color: var(--border);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 9px 16px;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      transition: all 0.15s ease;
    }

    .btn:hover {
      border-color: var(--accent);
    }

    .btn-primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #fff;
    }

    .btn-primary:hover {
      background: var(--accent-hover);
      border-color: var(--accent-hover);
    }

    .btn-danger {
      background: rgba(239, 68, 68, 0.12);
      border-color: rgba(239, 68, 68, 0.35);
      color: #fca5a5;
    }

    main {
      width: 100%;
      max-width: 1080px;
      margin: 0 auto;
      padding: 28px 20px 60px;
      flex: 1;
    }

    .view {
      display: none;
    }

    .view.active {
      display: block;
    }

    .hero {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 36px 28px;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
      flex-wrap: wrap;
    }

    .hero h1 {
      font-size: 2rem;
      letter-spacing: -0.03em;
      margin-bottom: 8px;
    }

    .hero p {
      color: var(--muted);
      max-width: 560px;
      line-height: 1.55;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 20px;
    }

    .card h3 {
      font-size: 1.05rem;
      margin-bottom: 8px;
    }

    .card p {
      color: var(--muted);
      font-size: 0.92rem;
      line-height: 1.5;
    }

    .stat-val {
      font-size: 1.75rem;
      font-weight: 700;
      margin-top: 6px;
      color: var(--accent);
    }

    .form-box {
      max-width: 440px;
      margin: 20px auto;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 28px;
    }

    .form-group {
      margin-bottom: 14px;
    }

    label {
      display: block;
      font-size: 0.85rem;
      color: var(--muted);
      margin-bottom: 6px;
    }

    input, textarea, select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      font-size: 0.95rem;
      font-family: inherit;
    }

    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: var(--accent);
    }

    .tabs {
      display: flex;
      gap: 8px;
      margin-bottom: 18px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 10px;
    }

    .badge {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      background: rgba(59, 130, 246, 0.15);
      color: #93c5fd;
      border: 1px solid rgba(59, 130, 246, 0.3);
    }

    .post-item {
      padding: 14px 0;
      border-bottom: 1px solid var(--border);
    }

    .post-item:last-child {
      border-bottom: none;
    }

    .post-meta {
      font-size: 0.8rem;
      color: var(--muted);
      margin-top: 4px;
    }

    .notice {
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.88rem;
      margin-top: 12px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text);
    }

    .maintenance-banner {
      display: none;
      background: rgba(239, 68, 68, 0.14);
      border-bottom: 1px solid rgba(239, 68, 68, 0.35);
      color: #fecaca;
      text-align: center;
      padding: 8px 16px;
      font-size: 0.88rem;
    }

    footer {
      border-top: 1px solid var(--border);
      padding: 20px;
      text-align: center;
      color: var(--muted);
      font-size: 0.85rem;
    }

    .hidden { display: none !important; }
  </style>
</head>
<body>

  <div id="maintenanceBanner" class="maintenance-banner">
    Maintenance mode is active. Some portal actions may be limited.
  </div>

  <header>
    <div class="brand">
      <span class="brand-dot"></span>
      <span>Yextras</span>
      <span id="modeBadge" class="badge">Cloudflare Pages</span>
    </div>

    <nav>
      <button class="nav-btn active" data-view="home">Portal</button>
      <button class="nav-btn" data-view="updates">Announcements</button>
      <button class="nav-btn" data-view="admin">Admin</button>
      <button class="nav-btn" data-view="account">Account</button>
    </nav>

    <div class="header-actions">
      <a class="btn btn-primary" href="__DISCORD_INVITE__" target="_blank" rel="noopener noreferrer">
        Join Discord
      </a>
    </div>
  </header>

  <main>
    <section id="view-home" class="view active">
      <div class="hero">
        <div>
          <h1>Welcome to Yextras</h1>
          <p>
            Official community hub, updates board, and member portal—running on static
            Cloudflare Pages with zero server downtime.
          </p>
          <div style="margin-top: 18px; display: flex; gap: 10px; flex-wrap: wrap;">
            <a class="btn btn-primary" href="__DISCORD_INVITE__" target="_blank" rel="noopener noreferrer">
              Join the Discord Server
            </a>
            <button class="btn" onclick="copyInvite()">Copy Invite Link</button>
            <button class="btn" onclick="switchView('account')">Member Sign In</button>
          </div>
          <div id="copyMsg" class="notice hidden">Copied __DISCORD_INVITE__</div>
        </div>
      </div>

      <div class="grid">
        <div class="card">
          <h3>Hosting Status</h3>
          <p>Static edge deployment via Cloudflare Pages. No 7-day trial credits.</p>
          <div class="stat-val">Online</div>
        </div>
        <div class="card">
          <h3>Announcements</h3>
          <p>Latest portal posts and community drops.</p>
          <div class="stat-val" id="statPosts">0</div>
        </div>
        <div class="card">
          <h3>Auth State</h3>
          <p id="statUserSub">Sign in or verify via email 2FA code.</p>
          <div class="stat-val" id="statUser" style="font-size:1.25rem; margin-top:12px;">Guest</div>
        </div>
      </div>

      <div class="card">
        <h3>Latest Updates</h3>
        <div id="homePostsList"></div>
      </div>
    </section>

    <section id="view-updates" class="view">
      <div class="card">
        <h3>All Community Announcements</h3>
        <p style="margin-bottom: 14px;">Posted directly from the Yextras Admin Dashboard.</p>
        <div id="allPostsList"></div>
      </div>
    </section>

    <section id="view-admin" class="view">
      <div id="adminLocked" class="card" style="text-align:center; padding: 40px 24px;">
        <h3>Admin Access Required</h3>
        <p style="margin: 8px 0 18px;">Sign in with an admin account to publish announcements or toggle maintenance mode.</p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="switchView('account')">Go to Sign In</button>
          <button class="btn" onclick="enableDemoAdmin()">Preview Admin (Demo Mode)</button>
        </div>
      </div>

      <div id="adminPanel" class="hidden">
        <div class="grid">
          <div class="card">
            <h3>Publish Announcement</h3>
            <div class="form-group" style="margin-top:12px;">
              <label for="postTitle">Title</label>
              <input id="postTitle" type="text" placeholder="e.g. Moved to Cloudflare Pages" />
            </div>
            <div class="form-group">
              <label for="postBody">Message</label>
              <textarea id="postBody" rows="3" placeholder="Write your update for the community..."></textarea>
            </div>
            <button class="btn btn-primary" onclick="publishPost()">Publish Post</button>
            <div id="adminNotice" class="notice hidden"></div>
          </div>

          <div class="card">
            <h3>Portal Controls</h3>
            <p style="margin-bottom:16px;">Quick toggles for the Yextras frontend.</p>
            <div style="display:flex; flex-direction:column; gap:10px;">
              <button class="btn" onclick="toggleMaintenance()">Toggle Maintenance Banner</button>
              <button class="btn btn-danger" onclick="clearDemoPosts()">Reset Local Posts</button>
            </div>
            <div class="notice" style="margin-top:16px;">
              <strong>Discord Link:</strong><br/>
              <span style="color:var(--muted);">__DISCORD_INVITE__</span>
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Manage Posts</h3>
          <div id="adminPostsList"></div>
        </div>
      </div>
    </section>

    <section id="view-account" class="view">
      <div class="form-box">
        <h3 style="margin-bottom: 6px;">Member Account</h3>
        <p style="color:var(--muted); font-size:0.88rem; margin-bottom:18px;">
          Sign in with email & password or 6-digit email OTP (2FA).
        </p>

        <div id="authSignedOut">
          <div class="tabs">
            <button class="nav-btn active" id="tabPass" onclick="setAuthTab('pass')">Password</button>
            <button class="nav-btn" id="tabOtp" onclick="setAuthTab('otp')">Email 2FA Code</button>
          </div>

          <div class="form-group">
            <label for="authEmail">Email</label>
            <input id="authEmail" type="email" placeholder="you@example.com" />
          </div>

          <div id="passFields">
            <div class="form-group">
              <label for="authPassword">Password</label>
              <input id="authPassword" type="password" placeholder="••••••••" />
            </div>
            <div style="display:flex; gap:10px;">
              <button class="btn btn-primary" style="flex:1;" onclick="signInPassword()">Sign In</button>
              <button class="btn" style="flex:1;" onclick="signUpPassword()">Sign Up</button>
            </div>
          </div>

          <div id="otpFields" class="hidden">
            <button class="btn btn-primary" style="width:100%; margin-bottom:12px;" onclick="sendEmailOtp()">
              Send 2FA Verification Code
            </button>
            <div class="form-group">
              <label for="authToken">6-Digit Code</label>
              <input id="authToken" type="text" placeholder="123456" />
            </div>
            <button class="btn" style="width:100%;" onclick="verifyEmailOtp()">Verify & Sign In</button>
          </div>
        </div>

        <div id="authSignedIn" class="hidden">
          <div class="notice" style="margin-bottom:14px;">
            Signed in as <strong id="signedInEmail"></strong><br/>
            Role: <span id="signedInRole" class="badge">member</span>
          </div>
          <button class="btn btn-danger" style="width:100%;" onclick="signOut()">Sign Out</button>
        </div>

        <div id="authNotice" class="notice hidden"></div>
      </div>
    </section>
  </main>

  <footer>
    Yextras &bull; Hosted on Cloudflare Pages &bull;
    <a href="__DISCORD_INVITE__" target="_blank" rel="noopener noreferrer" style="color:var(--accent); text-decoration:none;">
      Discord
    </a>
  </footer>

  <script>
    const SUPABASE_URL = "__SUPABASE_URL__";
    const SUPABASE_ANON_KEY = "__SUPABASE_ANON_KEY__";
    const ADMIN_EMAILS = ["__ADMIN_EMAIL__"];
    const DISCORD_INVITE = "__DISCORD_INVITE__";

    const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase);
    const sb = hasSupabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

    let currentUser = null;
    let isDemoAdmin = false;

    const DEFAULT_POSTS = [
      {
        id: "welcome-1",
        title: "Welcome to the new Yextras portal",
        body: "We moved off Fly.io to Cloudflare Pages so the site stays online permanently with zero credit limits.",
        date: new Date().toLocaleDateString()
      }
    ];

    function getPosts() {
      const saved = localStorage.getItem("yextras_posts");
      return saved ? JSON.parse(saved) : [...DEFAULT_POSTS];
    }

    function savePosts(posts) {
      localStorage.setItem("yextras_posts", JSON.stringify(posts));
      renderPosts();
    }

    function renderPosts() {
      const posts = getPosts();
      document.getElementById("statPosts").textContent = posts.length;

      const html = posts.length
        ? posts.map(p => `
            <div class="post-item">
              <strong>${escapeHtml(p.title)}</strong>
              <p style="color:var(--muted); margin-top:4px; font-size:0.92rem;">${escapeHtml(p.body)}</p>
              <div class="post-meta">${escapeHtml(p.date)}</div>
            </div>
          `).join("")
        : `<p style="color:var(--muted);">No announcements yet.</p>`;

      document.getElementById("homePostsList").innerHTML = html;
      document.getElementById("allPostsList").innerHTML = html;

      document.getElementById("adminPostsList").innerHTML = posts.map(p => `
        <div class="post-item" style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <strong>${escapeHtml(p.title)}</strong>
            <div class="post-meta">${escapeHtml(p.date)}</div>
          </div>
          <button class="btn btn-danger" onclick="deletePost('${p.id}')">Delete</button>
        </div>
      `).join("") || `<p style="color:var(--muted);">No posts to manage.</p>`;
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, s => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[s]));
    }

    document.querySelectorAll(".nav-btn[data-view]").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    function switchView(name) {
      document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
      document.getElementById(`view-${name}`).classList.add("active");
      document.querySelectorAll(".nav-btn[data-view]").forEach(b => {
        b.classList.toggle("active", b.dataset.view === name);
      });
    }

    function copyInvite() {
      navigator.clipboard.writeText(DISCORD_INVITE);
      const msg = document.getElementById("copyMsg");
      msg.classList.remove("hidden");
      setTimeout(() => msg.classList.add("hidden"), 2500);
    }

    function isAdmin() {
      if (isDemoAdmin) return true;
      return currentUser && ADMIN_EMAILS.includes((currentUser.email || "").toLowerCase());
    }

    function updateAuthUI() {
      const signedIn = Boolean(currentUser || isDemoAdmin);
      document.getElementById("authSignedOut").classList.toggle("hidden", signedIn);
      document.getElementById("authSignedIn").classList.toggle("hidden", !signedIn);
      document.getElementById("adminLocked").classList.toggle("hidden", isAdmin());
      document.getElementById("adminPanel").classList.toggle("hidden", !isAdmin());

      const label = currentUser ? currentUser.email : (isDemoAdmin ? "Demo Admin" : "Guest");
      document.getElementById("statUser").textContent = label;
      document.getElementById("signedInEmail").textContent = label;
      document.getElementById("signedInRole").textContent = isAdmin() ? "admin" : "member";
    }

    function enableDemoAdmin() {
      isDemoAdmin = true;
      updateAuthUI();
    }

    function publishPost() {
      const title = document.getElementById("postTitle").value.trim();
      const body = document.getElementById("postBody").value.trim();
      const notice = document.getElementById("adminNotice");
      if (!title || !body) {
        notice.textContent = "Enter both a title and message.";
        notice.classList.remove("hidden");
        return;
      }
      const posts = getPosts();
      posts.unshift({ id: String(Date.now()), title, body, date: new Date().toLocaleDateString() });
      savePosts(posts);
      document.getElementById("postTitle").value = "";
      document.getElementById("postBody").value = "";
      notice.textContent = "Announcement published.";
      notice.classList.remove("hidden");
    }

    function deletePost(id) {
      savePosts(getPosts().filter(p => p.id !== id));
    }

    function clearDemoPosts() {
      savePosts([...DEFAULT_POSTS]);
    }

    function toggleMaintenance() {
      const banner = document.getElementById("maintenanceBanner");
      const active = banner.style.display === "block";
      banner.style.display = active ? "none" : "block";
      localStorage.setItem("yextras_maint", active ? "0" : "1");
    }

    function setAuthTab(tab) {
      document.getElementById("tabPass").classList.toggle("active", tab === "pass");
      document.getElementById("tabOtp").classList.toggle("active", tab === "otp");
      document.getElementById("passFields").classList.toggle("hidden", tab !== "pass");
      document.getElementById("otpFields").classList.toggle("hidden", tab !== "otp");
    }

    function showAuthMsg(msg) {
      const el = document.getElementById("authNotice");
      el.textContent = msg;
      el.classList.remove("hidden");
    }

    async function signInPassword() {
      if (!sb) return showAuthMsg("Add SUPABASE_URL & SUPABASE_ANON_KEY at the top of the Python script to enable live sign-in.");
      const email = document.getElementById("authEmail").value.trim();
      const password = document.getElementById("authPassword").value;
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return showAuthMsg(error.message);
      currentUser = data.user;
      updateAuthUI();
      showAuthMsg("Signed in.");
    }

    async function signUpPassword() {
      if (!sb) return showAuthMsg("Add SUPABASE_URL & SUPABASE_ANON_KEY at the top of the Python script to enable live sign-up.");
      const email = document.getElementById("authEmail").value.trim();
      const password = document.getElementById("authPassword").value;
      const { error } = await sb.auth.signUp({ email, password });
      if (error) return showAuthMsg(error.message);
      showAuthMsg("Check your email to verify your account.");
    }

    async function sendEmailOtp() {
      if (!sb) return showAuthMsg("Add SUPABASE_URL & SUPABASE_ANON_KEY to send 2FA email codes.");
      const email = document.getElementById("authEmail").value.trim();
      const { error } = await sb.auth.signInWithOtp({ email });
      if (error) return showAuthMsg(error.message);
      showAuthMsg("2FA verification code sent to your email.");
    }

    async function verifyEmailOtp() {
      if (!sb) return showAuthMsg("Add SUPABASE_URL & SUPABASE_ANON_KEY to verify codes.");
      const email = document.getElementById("authEmail").value.trim();
      const token = document.getElementById("authToken").value.trim();
      const { data, error } = await sb.auth.verifyOtp({ email, token, type: "email" });
      if (error) return showAuthMsg(error.message);
      currentUser = data.user;
      updateAuthUI();
      showAuthMsg("Verified and signed in.");
    }

    async function signOut() {
      if (sb) await sb.auth.signOut();
      currentUser = null;
      isDemoAdmin = false;
      updateAuthUI();
      showAuthMsg("Signed out.");
    }

    (async function init() {
      if (!hasSupabase) {
        document.getElementById("modeBadge").textContent = "Demo Mode";
      } else {
        const { data } = await sb.auth.getUser();
        currentUser = data.user;
      }
      if (localStorage.getItem("yextras_maint") === "1") {
        document.getElementById("maintenanceBanner").style.display = "block";
      }
      renderPosts();
      updateAuthUI();
    })();
  </script>
</body>
</html>
"""

# Edit your config right here before running
DISCORD_INVITE = "https://discord.gg/2NhnGTUt9"
SUPABASE_URL = ""
SUPABASE_ANON_KEY = ""
ADMIN_EMAIL = "admin@example.com"


def build_yextras(output_path: str = "index.html") -> Path:
    rendered = (
        HTML_TEMPLATE
        .replace("__DISCORD_INVITE__", DISCORD_INVITE)
        .replace("__SUPABASE_URL__", SUPABASE_URL)
        .replace("__SUPABASE_ANON_KEY__", SUPABASE_ANON_KEY)
        .replace("__ADMIN_EMAIL__", ADMIN_EMAIL.lower())
    )
    target = Path(output_path)
    target.write_text(rendered, encoding="utf-8")
    return target


if __name__ == "__main__":
    out = build_yextras()
    print(f"Generated {out.resolve()} — ready to upload to Cloudflare Pages.")
