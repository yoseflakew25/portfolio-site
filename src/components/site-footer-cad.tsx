import Link from "next/link"

import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { BuildInfo } from "@/lib/build-info"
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
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import registryStats from "../../registry-stats.json"
import { ChanhDaiMark } from "./chanhdai-mark"

const OPENPANEL_URL =
  "https://openpanel.dev?utm_source=yoseflakew.com&utm_medium=referral&utm_campaign=footer"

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

            <HandwrittenNote
              className="right-3 bottom-10 hidden w-28 flex-col items-start pointer-fine:xl:flex"
              aria-hidden
            >
              <HandwrittenArrow className="-rotate-12" />
              <span className="ml-2 -rotate-3">
                say hi
                <span className="block" />
                down here
              </span>
            </HandwrittenNote>

            <figcaption className="pointer-events-none absolute right-3 bottom-3 font-serif text-sm/none tracking-wide text-[color-mix(in_oklab,var(--muted-foreground)_60%,var(--background))] tabular-nums select-none">
              Fig. ∞.
            </figcaption>
          </figure>

          <div className="flex flex-col border-t border-line sm:border-t-0">
            <div className="screen-line-bottom flex items-baseline justify-between gap-3 px-4 py-2.5 font-mono text-[0.625rem]/none tracking-[0.18em] text-muted-foreground uppercase">
              <span>Sheet</span>
              <span>end of drawing</span>
            </div>

            <div className="flex flex-1 flex-col justify-end px-4 pt-5 pb-4">
              <p className="font-heading text-[1.75rem]/none font-medium tracking-tight">
                {USER.displayName}
              </p>
              <p className="mt-2 max-w-[18rem] text-sm text-pretty text-muted-foreground">
                {USER.bio}
              </p>
              <p className="mt-4 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
                Rev. {build.date.replaceAll("-", ".")}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px border-t border-line bg-line">
              <MetaCell label="Build">
                <BuildValue build={build} />
              </MetaCell>
              <MetaCell label="Registry">{registryStats.total} items</MetaCell>
              <MetaCell label="License">
                <a
                  className="link-underline"
                  href={LICENSE.url}
                  target="_blank"
                  rel="noopener"
                >
                  {LICENSE.name}
                </a>
              </MetaCell>
              <MetaCell label="Source">
                <a
                  className="link-underline"
                  href={SOURCE_CODE_GITHUB_URL}
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </MetaCell>
            </dl>
          </div>
        </div>

        {/* Social rails — full-width blueprint rows instead of icon chips */}
        <ul className="screen-line-bottom divide-y divide-line">
          {socials.map(({ title, handle, href, icon: Icon, label }) => (
            <li key={title}>
              <a
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                className="group/social flex items-center gap-3 px-4 py-3 transition-[background-color] hover:bg-foreground/3"
              >
                <Icon className="size-4 shrink-0 text-muted-foreground transition-[color] group-hover/social:text-foreground" />
                <span className="font-mono text-[0.625rem] tracking-[0.16em] text-muted-foreground uppercase">
                  {title}
                </span>
                <span className="ml-auto font-mono text-sm tabular-nums transition-[color] group-hover/social:text-foreground">
                  {handle}
                </span>
                <span
                  className="font-mono text-muted-foreground/50 transition-[color,transform] group-hover/social:translate-x-0.5 group-hover/social:text-foreground"
                  aria-hidden
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Agent / ops strip */}
        <div className="screen-line-bottom flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3 font-mono text-[0.6875rem] text-muted-foreground">
          <span className="tracking-wider uppercase">For agents</span>
          <span aria-hidden>·</span>
          <a
            className="link-underline"
            href="/llms.txt"
            target="_blank"
            rel="noopener"
          >
            llms.txt
          </a>
          <a
            className="link-underline"
            href="/index.md"
            target="_blank"
            rel="noopener"
          >
            index.md
          </a>
          <span aria-hidden className="hidden sm:inline">
            ·
          </span>
          <a
            className="hidden link-underline sm:inline"
            href={OPENPANEL_URL}
            target="_blank"
            rel="noopener"
          >
            OpenPanel
          </a>
        </div>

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

function BuildValue({ build }: { build: BuildInfo }) {
  if (!build.commitShortSha) {
    return <span className="text-muted-foreground">local</span>
  }

  return (
    <>
      {build.commitUrl ? (
        <a
          className="link-underline"
          href={build.commitUrl}
          target="_blank"
          rel="noopener"
        >
          {build.commitShortSha}
        </a>
      ) : (
        build.commitShortSha
      )}
      {build.environment !== "production" && (
        <span className="text-muted-foreground">
          {" "}
          ({build.environment === "development" ? "local" : build.environment})
        </span>
      )}
    </>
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
        "flex min-w-0 flex-col gap-1 bg-background px-4 py-3",
        className
      )}
    >
      <dt className="font-mono text-[0.625rem]/none tracking-[0.16em] text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="font-mono text-sm">{children}</dd>
    </div>
  )
}
