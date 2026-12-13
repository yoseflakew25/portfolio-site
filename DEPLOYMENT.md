# Deployment

This site is built for [Vercel](https://vercel.com). Production builds run `pnpm registry:build && next build` (see `package.json`).

## Before you deploy

1. **Canonical URL** — `NEXT_PUBLIC_APP_URL` must match your live origin (no trailing slash). It drives metadata, sitemap, RSS, OG URLs, and JSON-LD.
2. **Secrets** — Never commit `.env.local`. Set variables in the Vercel project **Settings → Environment Variables** (Production, and Preview if you use preview URLs).
3. **Gemini chat** — The portfolio assistant runs entirely in the browser. Create a key at [Google AI Studio](https://aistudio.google.com/apikey), add it as `NEXT_PUBLIC_GEMINI_API_KEY`, and **restrict HTTP referrers** to your domain (e.g. `https://yoseflakew.com/*`, `https://*.vercel.app/*` for previews). Rotate any key that was ever pasted in chat or committed.
4. **Assets** — Commit project preview images under `public/images/projects/` and verify portfolio data in `src/features/portfolio/data/`.
5. **Local check** — From the repo root:

```bash
pnpm install
pnpm check-types
pnpm lint
pnpm build
pnpm start   # optional smoke test on http://localhost:3000
```

If `pnpm install` warns about ignored build scripts, run `pnpm approve-builds esbuild`.

## Vercel project settings

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Node.js version | **22.x** (matches `engines` in `package.json`) |
| Package manager | pnpm (auto from `packageManager` field) |
| Install command | `pnpm install` (default) |
| Build command | `pnpm build` (default) |
| Output directory | (default — Next.js) |

Connect the GitHub repo `yoseflakew25/portfolio-site`, import the project, and deploy from the `main` branch.

## Environment variables

### Required for your portfolio

| Variable | Environments | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | Production, Preview | e.g. `https://yoseflakew.com` on production; preview can use the Vercel URL or your preview domain. |
| `NEXT_PUBLIC_GEMINI_API_KEY` | Production, Preview | Browser-visible; referrer-restrict the key. Chat is disabled in UI when empty. |

### Recommended

| Variable | Environments | Notes |
| --- | --- | --- |
| `GITHUB_API_TOKEN` | Production, Preview | **Server only** (no `NEXT_PUBLIC_`). Powers GitHub star count and contribution graph for your user. Fine-grained or classic token with `public_repo` (and `repo` if you want private commits in the graph). |

### Registry (only if you publish the shadcn registry from this site)

| Variable | Example |
| --- | --- |
| `NEXT_PUBLIC_REGISTRY_NAMESPACE` | `@yoseflakew` |
| `NEXT_PUBLIC_REGISTRY_NAMESPACE_URL` | `https://yoseflakew.com/r/{name}.json` |

Defaults in code fall back to `yoseflakew.com` when unset.

### Optional

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager |
| `NEXT_PUBLIC_OPENPANEL_CLIENT_ID` | Client analytics (omit to disable) |
| `OPENPANEL_PROJECT_ID`, `OPENPANEL_CLIENT_ID`, `OPENPANEL_CLIENT_SECRET` | `/insights` page (server) |
| `NEXT_PUBLIC_CARBON_ADS_*` | Carbon ads on doc pages |
| `DISCORD_FEEDBACK_WEBHOOK_URL` | “Was this helpful?” on docs |
| `NEXT_PUBLIC_DMCA_URL` | Footer DMCA link |

`VERCEL_ENV` and `VERCEL_GIT_COMMIT_SHA` are injected automatically on Vercel.

## Custom domain

1. Vercel → Project → **Settings → Domains** → add `yoseflakew.com` (and `www` if needed).
2. Point DNS at Vercel (A/AAAA or CNAME per Vercel’s instructions).
3. Set **Production** `NEXT_PUBLIC_APP_URL` to `https://yoseflakew.com`.
4. Update Gemini API key referrers to include the production domain.
5. Redeploy production after env changes.

## After deploy

- Open `/` — projects, experience hover previews, dark mode, chat widget.
- Check `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/twitter-image`.
- Share a link in [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) or similar to refresh OG cache.
- Confirm chat works on production (network tab: Generative Language API; fix referrers if 403).

## Troubleshooting

| Issue | What to do |
| --- | --- |
| Build fails on `bun` | This repo uses `tsx` for `registry:build`; pull latest `package.json` and run `pnpm install`. |
| Wrong canonical URLs in metadata | `NEXT_PUBLIC_APP_URL` on the deployment environment; redeploy. |
| Chat “not configured” | Set `NEXT_PUBLIC_GEMINI_API_KEY` and redeploy. |
| Chat 403 from Google | Referrer restrictions on the API key. |
| Empty GitHub graph / stars | Set `GITHUB_API_TOKEN` (server env, not public). |