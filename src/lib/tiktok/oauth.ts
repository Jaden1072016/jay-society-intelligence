import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { TIKTOK_AUTHORIZE_URL, TIKTOK_TOKEN_URL, getTikTokConfig } from "./config";

export type TikTokTokenResponse = {
  access_token: string;
  expires_in: number;
  open_id: string;
  refresh_token: string;
  refresh_expires_in: number;
  scope: string;
  token_type: string;
};

const b64url = (buf: Buffer) => buf.toString("base64url");

/** Random state for CSRF protection and a PKCE verifier/challenge pair. */
export function createAuthRequest() {
  const state = b64url(randomBytes(24));
  const codeVerifier = b64url(randomBytes(48));
  const codeChallenge = b64url(createHash("sha256").update(codeVerifier).digest());
  return { state, codeVerifier, codeChallenge };
}

export function buildAuthorizeUrl(state: string, codeChallenge: string) {
  const cfg = getTikTokConfig();
  const params = new URLSearchParams({
    client_key: cfg.clientKey,
    response_type: "code",
    scope: cfg.scopes.join(","),
    redirect_uri: cfg.redirectUri,
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  });
  return `${TIKTOK_AUTHORIZE_URL}?${params.toString()}`;
}

export async function exchangeCodeForToken(code: string, codeVerifier: string): Promise<TikTokTokenResponse> {
  const cfg = getTikTokConfig();
  const res = await fetch(TIKTOK_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: cfg.clientKey,
      client_secret: cfg.clientSecret,
      code,
      grant_type: "authorization_code",
      redirect_uri: cfg.redirectUri,
      code_verifier: codeVerifier,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`TikTok token exchange failed with status ${res.status}`);
  return (await res.json()) as TikTokTokenResponse;
}

// TODO before enabling: persist tokens encrypted (TOKEN_ENCRYPTION_KEY) in a database,
// tied to an authenticated user session, and implement disconnect + revoke.
