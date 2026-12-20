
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
        options: {
          data: { username },
        },
      });

      if (error) {
        reportAuthError(error);
        return fail(error, "signup");
      }

      succeed("signup", { userId: data.user?.id || null });

      if ($("password")) $("password").value = "";

      toast("Account created successfully!");

      await refreshSessionAndProfile();
    } catch (err) {
      reportAuthError(err);
      fail(err, "signup");
    }
  });
}
