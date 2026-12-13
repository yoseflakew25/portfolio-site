import type { Route } from "next"

import type { NavItem } from "@/types/nav"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || "https://yoseflakew.com",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const LICENSE = {
  name: "MIT License",
  url: "https://github.com/yoseflakew25/portfolio-site/blob/main/LICENSE",
}

export const META_THEME_COLORS = {
  light: "#f8f2e9",
  dark: "#241d18",
}

export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "Work",
    href: "/#projects" as Route,
  },
  {
    title: "Experience",
    href: "/#experience" as Route,
  },
  {
    title: "Stack",
    href: "/#stack" as Route,
  },
  {
    title: "Contact",
    href: SOCIAL.linkedin.href as Route,
    external: true,
  },
]

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
]

export const X_HANDLE = SOCIAL.x.handle
export const GITHUB_USERNAME = SOCIAL.github.handle
export const SOURCE_CODE_GITHUB_REPO = "yoseflakew25/portfolio-site"
export const SOURCE_CODE_GITHUB_URL =
  "https://github.com/yoseflakew25/portfolio-site"

export const SPONSORSHIP_URL = "https://github.com/sponsors/yoseflakew25"

export const UTM_PARAMS = {
  utm_source: "yoseflakew.com",
}
