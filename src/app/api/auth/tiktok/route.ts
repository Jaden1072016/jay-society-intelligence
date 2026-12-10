import { NextResponse } from "next/server";
import { getTikTokConfig } from "@/lib/tiktok/config";
import { buildAuthorizeUrl, createAuthRequest } from "@/lib/tiktok/oauth";

export const dynamic = "force-dynamic";

// Starts TikTok OAuth. Disabled until API access is approved and env vars are set.
export async function GET() {
  const cfg = getTikTokConfig();
  if (!cfg.enabled) {
    return NextResponse.json(
      {
        status: "in_development",
        message: "TikTok account connection is not available yet. It will be enabled once API access is approved.",
      },
      { status: 503 },
    );
  }

  const { state, codeVerifier, codeChallenge } = createAuthRequest();
  const res = NextResponse.redirect(buildAuthorizeUrl(state, codeChallenge));
  const cookie = { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/api/auth/tiktok", maxAge: 600 };
  res.cookies.set("tt_oauth_state", state, cookie);
  res.cookies.set("tt_pkce_verifier", codeVerifier, cookie);
  return res;
}
