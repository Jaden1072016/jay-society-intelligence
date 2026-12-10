// Server-only TikTok OAuth configuration.
// Account connection is switched OFF until TikTok approves API access.
// Secrets are read from environment variables and are never sent to the browser.
import "server-only";

export const TIKTOK_AUTHORIZE_URL = "https://www.tiktok.com/v2/auth/authorize/";
export const TIKTOK_TOKEN_URL = "https://open.tiktokapis.com/v2/oauth/token/";
export const TIKTOK_REVOKE_URL = "https://open.tiktokapis.com/v2/oauth/revoke/";

export function getTikTokConfig() {
  const enabled = process.env.TIKTOK_OAUTH_ENABLED === "true";
  const clientKey = process.env.TIKTOK_CLIENT_KEY || "";
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET || "";
  const redirectUri = process.env.TIKTOK_REDIRECT_URI || "";
  const scopes = (process.env.TIKTOK_SCOPES || "user.info.basic").split(",").map((s) => s.trim()).filter(Boolean);

  return {
    enabled: enabled && Boolean(clientKey && clientSecret && redirectUri),
    clientKey,
    clientSecret,
    redirectUri,
    scopes,
  };
}
