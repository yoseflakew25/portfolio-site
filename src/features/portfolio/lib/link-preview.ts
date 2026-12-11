/** Hosts that don't make useful website screenshots for hover previews. */
const SKIP_PREVIEW_HOSTS = new Set([
  "github.com",
  "www.github.com",
  "gist.github.com",
])

export function getHostname(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return null
  }
}

export function canShowLinkPreview(url: string): boolean {
  try {
    const { protocol, hostname } = new URL(url)
    if (protocol !== "http:" && protocol !== "https:") return false
    return !SKIP_PREVIEW_HOSTS.has(hostname)
  } catch {
    return false
  }
}

/**
 * Local OG preview endpoint — resolves `og:image` (cached) or a branded SVG
 * fallback. Prefer an explicit `previewImage` when you have a real screenshot.
 */
export function getLinkPreviewImageUrl(
  url: string,
  previewImage?: string | null
): string | null {
  if (previewImage) return previewImage
  if (!canShowLinkPreview(url)) return null
  return `/api/og-preview?url=${encodeURIComponent(url)}`
}
