import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles — the single source of truth. Icons are
 * bound separately in `social-link-icons.tsx` (keyed by the same `SocialName`),
 * so adding a profile here forces the icon map to stay in sync at compile time.
 */
export const SOCIAL = {
  x: {
    title: "X",
    handle: "@YOSEFLAKEWW",
    href: "https://x.com/YOSEFLAKEWW",
    sameAs: true,
  },
  github: {
    title: "GitHub",
    handle: "yoseflakew25",
    href: "https://github.com/yoseflakew25",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "yosef-lakeww",
    href: "https://www.linkedin.com/in/yosef-lakeww/",
    sameAs: true,
  },
  telegram: {
    title: "Telegram",
    handle: "@Josscy",
    href: "https://t.me/Josscy",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))

/** Public résumé PDF served from `/public/resume`. */
export const RESUME_URL = "/resume/yosef-lakew-resume.pdf"
