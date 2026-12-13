import { Suspense } from "react"

import { createPageMetadata } from "@/lib/seo"

import { Game } from "./game"

export const metadata = createPageMetadata({
  title: "Daikanoid",
  description: "A desktop-only breakout game.",
  path: "/game",
  image: {
    url: "https://assets.chanhdai.com/images/blog/daikanoid.webp",
    alt: "Daikanoid",
  },
  robots: {
    index: false,
    follow: false,
  },
})

export default function GamePage() {
  return (
    <div className="grid min-h-svh place-items-center py-6">
      <h1 className="sr-only">Daikanoid</h1>

      <section className="flex flex-col items-center gap-6 lg:hidden">
        <p>Open this page on a desktop to play.</p>
      </section>

      <section className="max-lg:hidden">
        <Suspense fallback={<div className="h-150 w-200 ring-1 ring-border" />}>
          <Game />
        </Suspense>
      </section>
    </div>
  )
}
