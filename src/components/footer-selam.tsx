"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

type FooterSelamProps = {
  className?: string
}

export function FooterSelam({ className }: FooterSelamProps) {
  const [timeLabel, setTimeLabel] = useState("—")

  useEffect(() => {
    const update = () => {
      setTimeLabel(formatAddisTime(USER.timeZone))
    }
    update()
    const id = window.setInterval(update, 30_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div
      className={cn(
        "flex flex-col gap-5 border-t border-line px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:py-10",
        className
      )}
    >
      <div className="max-w-xl min-w-0">
        <p className="font-heading text-[1.65rem] leading-[1.15] font-semibold tracking-tight text-balance sm:text-[1.85rem]">
          Building something? Say Hello
        </p>

        <p className="mt-3 max-w-md text-sm/relaxed text-pretty text-foreground/70 sm:text-[0.9375rem]">
          It&apos;s{" "}
          <span
            className="text-foreground tabular-nums"
            suppressHydrationWarning
          >
            {timeLabel}
          </span>{" "}
          in Addis and I&apos;m likely at the keyboard. Replies are quick.
        </p>
      </div>

      <a
        href={SOCIAL.linkedin.href}
        target="_blank"
        rel="noopener"
        aria-label="Message me on LinkedIn"
        className="inline-flex w-fit shrink-0 items-center gap-2 border border-line bg-background px-3 py-2 font-mono text-[0.6875rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:bg-foreground hover:text-background"
      >
        Send message
        <span aria-hidden>↗</span>
      </a>
    </div>
  )
}

function formatAddisTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date())
  } catch {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date())
  }
}
