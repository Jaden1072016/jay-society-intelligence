# Jay Society Intelligence (website)

Marketing and compliance website for Jay Society Intelligence, an organic TikTok analytics and creator intelligence platform in development.

Stack: Next.js 15 (App Router), TypeScript, Tailwind CSS v4. Fonts are self-hosted via Fontsource.

## Pages
`/`, `/features`, `/about`, `/contact`, `/privacy`, `/terms`, plus `/sitemap.xml`, `/robots.txt`, `/icon.svg` (favicon) and `/api/health`.

## Local development
```bash
cp .env.example .env.local
npm install
npm run dev
```

## Environment variables
See `.env.example`. `NEXT_PUBLIC_SITE_URL` is read at build time for canonical URLs and the sitemap, so set it before building. Server secrets (TikTok client secret, encryption key) must only be set in Railway variables, never committed.

## TikTok OAuth (prepared, disabled)
- `src/lib/tiktok/config.ts` reads OAuth config from env (server only).
- `src/lib/tiktok/oauth.ts` builds the authorize URL with state + PKCE and exchanges codes for tokens.
- `GET /api/auth/tiktok` starts the flow; `GET /api/auth/tiktok/callback` is the redirect URI.
- Both return `503 in_development` until `TIKTOK_OAUTH_ENABLED=true` and keys are set.
- Before enabling: add user accounts, encrypted token storage (`TOKEN_ENCRYPTION_KEY`, `DATABASE_URL`), disconnect + revoke, and deletion jobs that match the Privacy Policy.

## Content rules
Feature status lives in `src/lib/site.ts`. Do not mark a feature `available` until it is live, and do not claim TikTok API approval or partnership until it is granted in writing.

## Deployment
Railway, using `railway.json` (build `npm run build`, start `npm start`, health check `/api/health`).
