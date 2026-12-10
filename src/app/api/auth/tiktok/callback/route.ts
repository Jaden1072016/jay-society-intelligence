import { NextResponse, type NextRequest } from "next/server";
import { getTikTokConfig } from "@/lib/tiktok/config";
import { exchangeCodeForToken } from "@/lib/tiktok/oauth";

export const dynamic = "force-dynamic";

// OAuth redirect target. Register this URL as the redirect URI in the TikTok developer portal.
export async function GET(req: NextRequest) {
  const cfg = getTikTokConfig();
  if (!cfg.enabled) {
    return NextResponse.json(
      { status: "in_development", message: "TikTok account connection is not available yet." },
      { status: 503 },
    );
  }

  const url = req.nextUrl;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const savedState = req.cookies.get("tt_oauth_state")?.value;
  const verifier = req.cookies.get("tt_pkce_verifier")?.value;

  if (url.searchParams.get("error")) {
    return NextResponse.redirect(new URL("/contact?connect=cancelled", url.origin));
  }
  if (!code || !state || !savedState || state !== savedState || !verifier) {
    return NextResponse.json({ error: "Invalid or expired authorization request." }, { status: 400 });
  }

  try {
    await exchangeCodeForToken(code, verifier);
    // TODO: encrypt and store the token for the signed-in user before enabling in production.
    const res = NextResponse.redirect(new URL("/?connected=1", url.origin));
    res.cookies.delete("tt_oauth_state");
    res.cookies.delete("tt_pkce_verifier");
    return res;
  } catch {
    return NextResponse.json({ error: "Could not complete TikTok authorization." }, { status: 502 });
  }
}
