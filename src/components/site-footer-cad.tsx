import Link from "next/link"

import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import { getBuildInfo } from "@/lib/build-info"
import { cn } from "@/lib/utils"
import {
  DmcaIcon,
  GitHubIcon,
  LinkedInIcon,
  TelegramIcon,
  XIcon,
} from "@/components/icons"
import { ChanhDaiMarkIsometric } from "@/features/portfolio/components/chanhdai-mark-isometric"
import {
  HandwrittenArrow,
  HandwrittenNote,
} from "@/features/portfolio/components/handwritten-note"
import { RESUME_URL, SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import { ChanhDaiMark } from "./chanhdai-mark"
import { FooterSelam } from "./footer-selam"

const FOOTER_TAGLINE =
  "Full-stack engineer building production systems worldwide."

/**
 * Closing plate for the site — same blueprint grammar as the hero:
 * figure + caption, handwritten margin note, screen lines, sparse title block.
 */
export function SiteFooterCad() {
  const build = getBuildInfo()
  const socials = [
    { ...SOCIAL.x, icon: XIcon, label: "X Profile" },
    { ...SOCIAL.github, icon: GitHubIcon, label: "GitHub Profile" },
    { ...SOCIAL.linkedin, icon: LinkedInIcon, label: "LinkedIn Profile" },
    { ...SOCIAL.telegram, icon: TelegramIcon, label: "Telegram Profile" },
  ] as const

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom screen-line-top-border before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        {/* Closing composition — mirrors ProfileHeader's figure / meta split */}
        <div className="screen-line-bottom grid grid-cols-1 overflow-y-clip sm:grid-cols-[1.15fr_0.85fr]">
          <figure className="relative border-line p-2 sm:border-r sm:p-4">
            <ChanhDaiMarkIsometric />

            <HandwrittenNote
              className="top-3 right-full hidden w-32 flex-col items-end pointer-fine:xl:flex"
              aria-hidden
            >
              <span className="mr-2 rotate-6 text-right">
                that&apos;s the
                <span className="block" />
                whole sheet
              </span>
              <HandwrittenArrow className="mr-1 -scale-x-100 rotate-12" />
            </HandwrittenNote>

            <figcaption className="pointer-events-none absolute right-3 bottom-3 font-mono text-sm/none tracking-wide text-muted-foreground tabular-nums select-none">
              Fig. ∞.
            </figcaption>
          </figure>

          <div className="flex flex-col border-t border-line sm:border-t-0">
            <div className="screen-line-bottom flex items-baseline justify-between gap-3 px-4 py-2.5 font-mono text-[0.625rem]/none tracking-[0.18em] text-muted-foreground uppercase">
              <span>Sheet</span>
              <span>end of drawing</span>
            </div>

            <div className="flex flex-1 flex-col justify-end px-4 pt-5 pb-4">
              <p className="font-heading text-[1.75rem]/none font-semibold tracking-tight">
                {USER.displayName}
              </p>
              <p className="mt-2 max-w-[18rem] text-sm text-pretty text-muted-foreground">
                {FOOTER_TAGLINE}
              </p>
              <p className="mt-4 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
                Rev. {build.date.replaceAll("-", ".")}
              </p>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener"
                className="mt-4 inline-flex w-fit items-center gap-2 border border-line bg-background px-3 py-2 font-mono text-[0.6875rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:bg-foreground hover:text-background"
              >
                Résumé
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Meta rail — Source / License / Based on */}
        <dl className="grid grid-cols-1 border-b border-line sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.55fr)]">
          <MetaCell
            label="Source code"
            className="border-b border-line sm:border-r sm:border-b-0"
          >
            <a
              className="link-underline"
              href={SOURCE_CODE_GITHUB_URL}
              target="_blank"
              rel="noopener"
            >
              GitHub
            </a>
          </MetaCell>
          <MetaCell
            label="License"
            className="border-b border-line sm:border-r sm:border-b-0"
          >
            <a
              className="link-underline"
              href={LICENSE.url}
              target="_blank"
              rel="noopener"
            >
              {LICENSE.name}
            </a>
          </MetaCell>
          <MetaCell label="Based on">
            <ul className="space-y-1">
              <li>
                <a
                  className="link-underline"
                  href="https://chanhdai.com"
                  target="_blank"
                  rel="noopener"
                >
                  chanhdai.com
                </a>
                {" by Chánh Đại, MIT"}
              </li>
              <li>
                Themes from the{" "}
                <a
                  className="link-underline"
                  href="https://rotli.co"
                  target="_blank"
                  rel="noopener"
                >
                  rotli
                </a>{" "}
                brand kit, MIT
              </li>
            </ul>
          </MetaCell>
        </dl>

        {/* Social grid — icon + label over handle + external arrow */}
        <ul className="screen-line-bottom grid grid-cols-2 sm:grid-cols-4">
          {socials.map(({ title, handle, href, icon: Icon, label }, index) => (
            <li
              key={title}
              className={cn(
                "border-line",
                index % 2 === 0 && "border-r",
                index < 2 && "border-b sm:border-b-0",
                index < 3 && "sm:border-r"
              )}
            >
              <a
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                className="group/social flex h-full min-h-24 flex-col justify-between gap-6 p-4 transition-[background-color] hover:bg-foreground/3"
              >
                <span className="flex items-center gap-2">
                  <Icon className="size-3.5 shrink-0 text-muted-foreground transition-[color] group-hover/social:text-foreground" />
                  <span className="font-mono text-[0.625rem] tracking-[0.16em] text-muted-foreground uppercase">
                    {title}
                  </span>
                </span>
                <span className="flex items-end justify-between gap-2">
                  <span className="min-w-0 truncate text-sm tracking-tight text-foreground/80 transition-[color] group-hover/social:text-foreground">
                    {handle}
                  </span>
                  <span
                    className="shrink-0 font-mono text-muted-foreground/50 transition-[color,transform] group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 group-hover/social:text-foreground"
                    aria-hidden
                  >
                    ↗
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <FooterSelam className="screen-line-bottom" />

        <div className="screen-line-top screen-line-bottom flex items-center gap-3 screen-line-bottom-border px-4 py-3 text-muted-foreground">
          <Link
            href="/"
            className="mr-auto text-muted-foreground transition-[color] hover:text-foreground"
            aria-label="Home"
          >
            <ChanhDaiMark className="h-4" />
          </Link>

          <a
            className="flex items-center transition-[color] hover:text-foreground"
            href={
              process.env.NEXT_PUBLIC_DMCA_URL ||
              "https://www.dmca.com/ProtectionPro.aspx"
            }
            target="_blank"
            rel="noopener"
            aria-label="DMCA.com Protection Status"
          >
            <DmcaIcon className="h-4 w-auto" />
          </a>
        </div>
      </div>

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}

function MetaCell({
  className,
  label,
  children,
}: {
  className?: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1.5 bg-background p-4",
        className
      )}
    >
      <dt className="text-[0.6875rem]/none tracking-[0.08em] text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="font-mono text-sm text-pretty">{children}</dd>
    </div>
  )
}
