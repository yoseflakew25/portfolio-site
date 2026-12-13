import localFont from "next/font/local"

import { cn } from "@/lib/utils"

// Self-hosted to avoid Next 16.3 Turbopack + next/font/google kit-URL failures.
// See https://github.com/vercel/next.js/issues/99114

/** Body / UI — geometric, readable. */
const fontSans = localFont({
  src: [
    {
      path: "../assets/fonts/Onest-latin-var.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-onest",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
})

/** Display headings — angular, gallery/creative feel. */
const fontHeading = localFont({
  src: [
    {
      path: "../assets/fonts/Syne-latin-var.woff2",
      weight: "400 800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-syne",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
})

const fontMono = localFont({
  src: [
    {
      path: "../assets/fonts/JetBrainsMono-latin-var.woff2",
      weight: "100 800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-jetbrains-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
})

const fontHandwritten = localFont({
  src: [
    {
      path: "../assets/fonts/Caveat-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/Caveat-latin.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-caveat",
  fallback: ["cursive"],
})

export const fontVariables = cn(
  fontSans.variable,
  fontHeading.variable,
  fontMono.variable,
  fontHandwritten.variable,
  "[--font-sans:var(--font-onest)]",
  "[--font-heading:var(--font-syne)]",
  "[--font-mono:var(--font-jetbrains-mono)]",
  "[--font-serif:var(--font-syne)]",
  "[--font-handwritten:var(--font-caveat)]"
)
