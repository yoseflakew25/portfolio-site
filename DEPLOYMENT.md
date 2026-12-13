# Deployment

Production builds run `pnpm registry:build && next build` (see `package.json`). This site is deployed on **Netlify** at [yoseflakew.com](https://yoseflakew.com) from [yoseflakew25/portfolio-site](https://github.com/yoseflakew25/portfolio-site).

Repo config: [`netlify.toml`](./netlify.toml) (build command, Node 22, pnpm hoisting).

## Connect your existing Netlify site to this repo

You already have a Netlify project (`porftoliowebsite`) with **yoseflakew.com**. Switch it to this codebase without losing the domain:

1. In Netlify, open the project that has **yoseflakew.com** (your overview shows “Deploys from GitHub with Next.js”).
2. Go to **Project configuration** → **Build & deploy** → **Continuous deployment** → **Repository**.
3. Choose **Link to a different repository** (or **Manage repository** → change linked repo).
4. Select **`yoseflakew25/portfolio-site`**, branch **`main`**.
5. Under **Build settings**, click **Edit settings** and confirm:
   - **Build command:** `pnpm build` (or leave blank to use `netlify.toml`)
   - **Publish directory:** `.next` (or leave blank to use `netlify.toml`)
   - **Base directory:** empty (repo root)
6. **Environment variables** → add or update (see table below). At minimum set `NEXT_PUBLIC_APP_URL` to `https://yoseflakew.com`.
7. **Deploys** → **Trigger deploy** → **Deploy site** (clear cache if the old site used different settings).
8. When the build succeeds, **Domain management** should still list `yoseflakew.com` on this project — no DNS change needed if the domain stayed on the same Netlify site.

If the old repo was a different Netlify project, either move the custom domain to this project (**Domain management** → remove from old, add here) or relink the project that already owns the domain (steps 1–7).

### Alternative: new Netlify site

1. **Add new project** → Import **`yoseflakew25/portfolio-site`**.
2. Netlify should detect Next.js; confirm build settings from `netlify.toml`.
3. **Domain management** → **Add domain** → `yoseflakew.com` (remove it from the old project first if Netlify warns of a conflict).

## Before you deploy

1. **Canonical URL** — `NEXT_PUBLIC_APP_URL` must match your live origin (no trailing slash). It drives metadata, sitemap, RSS, OG URLs, and JSON-LD.
2. **Secrets** — Never commit `.env.local`. Set variables in Netlify **Project configuration → Environment variables** (Production and Deploy previews).
3. **Gemini chat** — Browser-only. Key from [Google AI Studio](https://aistudio.google.com/apikey) as `NEXT_PUBLIC_GEMINI_API_KEY`. Restrict HTTP referrers to `https://yoseflakew.com/*` and `https://*.netlify.app/*` for branch/deploy previews.
4. **Local check:**

```bash
pnpm install
pnpm check-types
pnpm lint
pnpm build
```

If `pnpm install` warns about ignored build scripts, run `pnpm approve-builds esbuild`.

## Environment variables (Netlify)

Set in the UI for **Production** (and **Deploy Previews** if you use them).

### Required for your portfolio

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | `https://yoseflakew.com` on production |
| `NEXT_PUBLIC_GEMINI_API_KEY` | Referrer-restricted; chat hidden when empty |

### Recommended

| Variable | Notes |
| --- | --- |
| `GITHUB_API_TOKEN` | **Server only** (not `NEXT_PUBLIC_`). GitHub stars + contribution graph |

### Registry (if you publish the shadcn registry from this site)

| Variable | Example |
| --- | --- |
| `NEXT_PUBLIC_REGISTRY_NAMESPACE` | `@yoseflakew` |
| `NEXT_PUBLIC_REGISTRY_NAMESPACE_URL` | `https://yoseflakew.com/r/{name}.json` |

### Optional

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager |
| `NEXT_PUBLIC_OPENPANEL_CLIENT_ID` | Client analytics (omit to disable) |
| `OPENPANEL_*` | `/insights` page |
| `NEXT_PUBLIC_CARBON_ADS_*` | Ads on doc pages |
| `DISCORD_FEEDBACK_WEBHOOK_URL` | Doc feedback webhook |
| `NEXT_PUBLIC_DMCA_URL` | Footer DMCA link |

Netlify sets `CONTEXT` (`production`, `deploy-preview`, …) and `COMMIT_REF` automatically. The footer build block reads those (and still supports Vercel if you mirror there later).

## After deploy

- Homepage: projects, hover previews, dark mode, chat.
- `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/twitter-image`.
- Test chat on production (403 → fix Gemini referrer allowlist).

## Troubleshooting

| Issue | What to do |
| --- | --- |
| Build fails: `bun: not found` | Use latest `main` (`registry:build` uses `tsx`). |
| Build fails on `pnpm install` / hoisting | `netlify.toml` and `.npmrc` configure pnpm for Netlify; redeploy with **Clear cache**. |
| 404 or old site after relink | Trigger **Clear cache and deploy**; confirm publish directory is `.next` and repo is `portfolio-site`. |
| Wrong URLs in metadata | `NEXT_PUBLIC_APP_URL=https://yoseflakew.com`, then redeploy. |
| Chat 403 | Gemini key HTTP referrer restrictions. |

## Vercel (optional)

Same repo works on Vercel: Framework Next.js, Node 22, build `pnpm build`, set the same env vars. `VERCEL_ENV` / `VERCEL_GIT_COMMIT_SHA` are optional for the footer.