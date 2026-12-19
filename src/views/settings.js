// Settings: account, profile, theme, staff moderation and the debug log.
import { icon } from "../pixel.js";

export function settingsView() {
  return `
    <section class="page" data-page="settings" aria-labelledby="settings-title">
      <header class="page-head">
        <h1 class="title-xl" id="settings-title" tabindex="-1">Settings</h1>
        <p class="lede">Sign in, edit your profile and pick a theme.</p>
      </header>

      <div class="settings-grid">
        <section class="card account-card" id="account-card" data-auth="out" data-mode="signin" aria-labelledby="account-title">
          <div class="card-head">
            <h2 class="title-m" id="account-title">Account</h2>
            <p class="status-line" id="status-text">Connecting...</p>
          </div>
          <div class="notice hidden" id="auth-notice"></div>

          <div class="when-out">
            <form class="form" id="auth-form" novalidate>
              <div class="seg" role="group" aria-label="Sign in or create an account">
                <button type="button" data-auth-mode="signin" aria-pressed="true">Sign in</button>
                <button type="button" data-auth-mode="signup" aria-pressed="false">Create account</button>
              </div>
              <div class="field">
                <label for="email">Email</label>
                <input class="input" id="email" type="email" autocomplete="email" inputmode="email" placeholder="player@example.com" aria-describedby="email-error">
                <p class="field-error" id="email-error"></p>
              </div>
              <div class="field">
                <label for="password">Password</label>
                <input class="input" id="password" type="password" autocomplete="current-password" placeholder="••••••••" aria-describedby="password-error">
                <p class="field-error" id="password-error"></p>
              </div>
              <div class="field only-signup">
                <label for="signup-username">Minecraft username</label>
                <input class="input" id="signup-username" type="text" autocomplete="nickname" placeholder="UnstablePlays" aria-describedby="signup-username-hint">
                <p class="hint" id="signup-username-hint">Shown to other players. You can change it later.</p>
              </div>
              <div class="actions">
                <button class="btn btn-primary" id="signin-btn" type="submit">Sign in</button>
                <button class="btn btn-primary" id="signup-btn" type="submit">Create account</button>
              </div>
            </form>
          </div>

          <div class="when-in">
            <p class="signed-in-as">Signed in as <strong id="signed-in-email"></strong></p>
            <div class="actions">
              <button class="btn" id="signout-btn" type="button">Sign out</button>
              <button class="btn" id="refresh-btn" type="button">Refresh</button>
              <button class="btn btn-quiet" id="signout-all-btn" type="button">Sign out everywhere</button>
            </div>
          </div>
        </section>

        <section class="card profile-card" aria-labelledby="profile-title">
          <h2 class="title-m" id="profile-title">Your profile</h2>
          <div>
            <p class="profile-name" id="profile-summary">Not signed in</p>
            <p class="profile-id" id="profile-id"></p>
          </div>
          <dl class="stats">
            <div><dt>Role</dt><dd id="role-badge">Guest</dd></div>
            <div><dt>Two-factor</dt><dd id="mfa-badge">–</dd></div>
            <div><dt>Standing</dt><dd id="ban-badge">–</dd></div>
          </dl>
          <div class="notice hidden" id="profile-notice"></div>
          <fieldset id="profile-fields" disabled>
            <div class="field">
              <label for="new-username">Username</label>
              <input class="input" id="new-username" type="text" autocomplete="nickname" placeholder="New username" aria-describedby="new-username-error">
              <p class="field-error" id="new-username-error"></p>
            </div>
            <div class="actions">
              <button class="btn btn-primary" id="save-profile-btn" type="button">Save username</button>
            </div>
          </fieldset>
        </section>

        <section class="card appearance-card" aria-labelledby="appearance-title">
          <div>
            <h2 class="title-m" id="appearance-title">Appearance</h2>
            <p class="sub">Pick a theme. It's remembered on this device.</p>
          </div>
          <div class="seg" role="group" aria-label="Theme">
            <button id="theme-dark-btn" type="button" aria-pressed="true">${icon("moon")}<span>Dark</span></button>
            <button id="theme-light-btn" type="button" aria-pressed="false">${icon("sun")}<span>Light</span></button>
          </div>
        </section>
      </div>

      <section class="card hidden admin-card" id="admin" aria-labelledby="admin-title">
        <div class="card-head">
          <h2 class="title-m" id="admin-title">Moderation</h2>
          <p class="status-line">Staff only. Pick someone from the list or paste their user ID.</p>
        </div>
        <div class="notice hidden" id="admin-notice"></div>
        <div class="form-row">
          <div class="field">
            <label for="target-id">User ID</label>
            <input class="input" id="target-id" type="text" spellcheck="false" autocomplete="off" placeholder="00000000-0000-0000-0000-000000000000">
          </div>
          <div class="field">
            <label for="ban-reason">Ban reason</label>
            <input class="input" id="ban-reason" type="text" placeholder="Rule violation">
          </div>
        </div>
        <div class="actions">
          <button class="btn btn-danger" id="ban-btn" type="button">${icon("barrier")}<span>Ban</span></button>
          <button class="btn btn-primary" id="unban-btn" type="button">Unban</button>
          <button class="btn" id="save-reason-btn" type="button">Update reason only</button>
          <button class="btn btn-quiet" id="load-profiles-btn" type="button">Reload list</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Username</th><th>Role</th><th>Two-factor</th><th>Banned</th><th>Reason</th><th>User ID</th></tr>
            </thead>
            <tbody id="profiles-body">
              <tr><td colspan="6">Nothing loaded yet.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <details class="card debug">
        <summary>Debug log</summary>
        <div class="debug-body">
          <div class="actions"><button class="btn" id="ping-btn" type="button">Check login server</button></div>
          <pre class="log" id="log">Ready.</pre>
        </div>
      </details>
    </section>

  `;
}
