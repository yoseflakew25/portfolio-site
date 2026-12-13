# Yosef Lakew

Personal portfolio for [Yosef Lakew](https://yoseflakew.com) — full-stack engineer based in Addis Ababa. Built to showcase shipped work, experience, and a small shadcn component registry.

**Live:** [yoseflakew.com](https://yoseflakew.com)

## Stack

- **Next.js 16** (App Router) + React 19
- **TypeScript**, Tailwind CSS v4, shadcn/ui
- **MDX** for blog and component docs
- **Vitest**, pnpm (`tsx` for registry build scripts; Bun optional for capture scripts)
- Deployed on **Vercel**

## What’s included

- Portfolio home: overview, stack, experience, education, projects, recognition
- Blog + bookmarks, craft demos, testimonials
- Custom shadcn registry (components, hooks, blocks) with install commands
- SEO: metadata, Open Graph / Twitter cards, JSON-LD (Person / WebSite / ProfilePage), sitemap, robots, `/llms.txt`
- Light / dark themes, vCard, spam-protected contact details
- Optional analytics via OpenPanel / GTM

## Quick start

```bash
git clone https://github.com/yoseflakew25/portfolio-site.git
cd portfolio-site
pnpm i
cp .env.example .env.local
pnpm dev
```

Open the app at the URL from `.env.local` (`NEXT_PUBLIC_APP_URL`, typically `https://ncdai.localhost` with portless, or your configured origin).

### Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` | Production build (runs `registry:build` first) |
| `pnpm test:run` | Vitest once |
| `pnpm lint` | ESLint |
| `pnpm check-types` | `tsc --noEmit` |
| `pnpm registry:build` | Rebuild the shadcn registry |

More detail: [DEVELOPMENT.md](./DEVELOPMENT.md).

## Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel setup, required env vars (`NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_GEMINI_API_KEY`, optional `GITHUB_API_TOKEN`), custom domain, and a post-deploy checklist.

## Project layout

| Path | Role |
| --- | --- |
| `src/app/` | App Router pages, layouts, API routes |
| `src/features/portfolio/` | Portfolio UI + data (`user`, experience, projects, …) |
| `src/features/doc/` | MDX content layer (blog + component docs) |
| `src/registry/` | Registry source (components, hooks, blocks, examples) |
| `src/config/` | Site, registry, and JSON-LD config |
| `src/components/` | Shared UI |

Portfolio copy lives mainly in `src/features/portfolio/data/`. Site URL and SEO defaults are in `src/config/site.ts`.

## License

MIT — see [LICENSE](./LICENSE).

Forked and adapted from [chanhdai.com](https://github.com/ncdai/chanhdai.com). If you reuse this codebase, replace personal branding, contact details, and assets with your own before publishing.
