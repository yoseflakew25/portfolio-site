export { cn } from "cn"

export function absoluteUrl(path: string) {
  const base = (
    process.env.NEXT_PUBLIC_APP_URL || "https://yoseflakew.com"
  ).replace(/\/$/, "")
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${base}${normalized}`
}
