import { unstable_cache } from "next/cache"

import {
  canShowLinkPreview,
  getHostname,
} from "@/features/portfolio/lib/link-preview"

export const runtime = "nodejs"

const OG_RE =
  /<meta[^>]+(?:property|name)=["'](?:og:image|twitter:image)["'][^>]+content=["']([^"']+)["'][^>]*>/i
const OG_RE_ALT =
  /<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image|twitter:image)["'][^>]*>/i

export async function GET(request: Request) {
  const target = new URL(request.url).searchParams.get("url")

  if (!target || !canShowLinkPreview(target)) {
    return new Response("Invalid url", { status: 400 })
  }

  const imageUrl = await getCachedOgImage(target)

  if (imageUrl) {
    return Response.redirect(imageUrl, 307)
  }

  const host = getHostname(target) ?? "preview"
  const svg = buildFallbackSvg(host)

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  })
}

const getCachedOgImage = unstable_cache(
  async (url: string) => fetchOgImage(url),
  ["og-preview-image"],
  { revalidate: 60 * 60 * 24 * 7 }
)

async function fetchOgImage(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; YosefLakewPortfolio/1.0; +https://yoseflakew.com)",
        Accept: "text/html",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    })

    if (!res.ok) return null

    const html = (await res.text()).slice(0, 200_000)
    const match = html.match(OG_RE) ?? html.match(OG_RE_ALT)
    if (!match?.[1]) return null

    const resolved = new URL(match[1], url)
    if (resolved.protocol !== "http:" && resolved.protocol !== "https:") {
      return null
    }

    return resolved.toString()
  } catch {
    return null
  }
}

function buildFallbackSvg(host: string) {
  const label = host.length > 28 ? `${host.slice(0, 26)}…` : host

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8f2e9"/>
      <stop offset="100%" stop-color="#e8d5c8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#g)"/>
  <rect x="64" y="64" width="1072" height="622" rx="24" fill="#fff" stroke="#c97e62" stroke-opacity="0.35" stroke-width="2"/>
  <circle cx="140" cy="160" r="18" fill="#c97e62"/>
  <circle cx="190" cy="160" r="18" fill="#d9a890"/>
  <circle cx="240" cy="160" r="18" fill="#e8d0c4"/>
  <text x="600" y="390" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#5c4033">${escapeXml(
    label
  )}</text>
  <text x="600" y="450" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="22" fill="#8a7568">Website preview</text>
</svg>`
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;")
}
