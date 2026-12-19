// Turns Supabase and network errors into a short title and a next step for the person.

export function describeError(err) {
  const message = String(err?.message || err?.error || err || "");
  const code = String(err?.code || "");
  const status = Number(err?.status || 0);
  const lower = message.toLowerCase();
  const has = (...needles) => needles.some((n) => lower.includes(n));

  if (has("failed to fetch", "networkerror", "load failed", "dynamically imported module", "network request failed")) {
    return {
      title: "Can't reach the login server",
      body: "Check your connection. If you use an ad blocker, VPN or DNS filter, allow supabase.co and esm.sh, then try again.",
    };
  }
  if (code === "user_banned" || has("user is banned")) {
    return { ban: true, title: "This account is banned", body: "Ask the staff in the Yextras Discord if you think this is a mistake." };
  }
  if (code === "invalid_credentials" || has("invalid login credentials")) {
    return { title: "Wrong email or password", body: "Check both and try again. Passwords are case-sensitive." };
  }
  if (code === "email_not_confirmed" || has("email not confirmed")) {
    return { title: "Confirm your email first", body: "Open the confirmation link we emailed you, then sign in." };
  }
  if (code === "otp_expired" || has("link is invalid or has expired")) {
    return {
      title: "That email link has expired",
      body: "Each link works once. Try signing in. If your email still needs confirming, choose Create account with the same email to get a new link.",
    };
  }
  if (code === "user_already_exists" || code === "email_exists" || has("already registered")) {
    return { title: "That email already has an account", body: "Switch to Sign in, or use a different email." };
  }
  if (code === "weak_password" || has("password should")) {
    return { title: "Pick a stronger password", body: message };
  }
  if (code === "email_address_invalid" || has("invalid format", "unable to validate email")) {
    return { title: "Check your email address", body: "That doesn't look like a valid email." };
  }
  if (status === 429 || code.startsWith("over_") || has("rate limit", "too many")) {
    return { title: "Too many attempts", body: "Wait a minute, then try again." };
  }
  if (code === "signup_disabled" || has("signups not allowed")) {
    return { title: "Sign-ups are closed", body: "New accounts can't be created right now." };
  }
  if (code === "23505" || has("duplicate key")) {
    return { title: "That username is taken", body: "Try a different one." };
  }
  if (code === "42501" || has("permission denied", "row-level security")) {
    return { title: "You don't have permission to do that", body: "Your account role doesn't allow this change." };
  }
  if (has("not signed in", "auth session missing", "jwt expired")) {
    return { title: "You're signed out", body: "Sign in again to continue." };
  }
  return { title: "Something went wrong", body: message || "Try again in a moment." };
}
