// Who may do what, beyond "is logged in".
//
// The server holds one GITHUB_TOKEN that can read private repositories, so a
// session on its own must never be enough to read data fetched with it. Those
// routes require an operator, and self-registration is closed in production
// unless it is switched on deliberately.

type Env = Record<string, string | undefined>;

/** Accounts named in OPERATOR_USERNAMES (comma-separated). Empty means none. */
export function operatorUsernames(env: Env = process.env): string[] {
  return (env.OPERATOR_USERNAMES ?? "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
}

export function isOperator(
  user: { username: string } | undefined | null,
  env: Env = process.env
): boolean {
  return !!user && operatorUsernames(env).includes(user.username);
}

/**
 * ALLOW_REGISTRATION decides when set to "true" or "false". Otherwise sign-up
 * is open in development and test only, and closed everywhere else.
 */
export function isRegistrationOpen(env: Env = process.env): boolean {
  if (env.ALLOW_REGISTRATION === "true") return true;
  if (env.ALLOW_REGISTRATION === "false") return false;
  return env.NODE_ENV === "development" || env.NODE_ENV === "test";
}
