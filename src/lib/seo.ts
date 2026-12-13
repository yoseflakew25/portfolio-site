import type { Metadata } from "next"

import { SITE_INFO, X_HANDLE } from "@/config/site"

export const OG_LOCALE = "en_US" as const

type SocialImageInput =
  | string
  | {
      url: string
      alt?: string
      width?: number
      height?: number
    }

export type PageMetadataInput = {
  title: string
  description: string
  /** Canonical path, e.g. `/blog` or `/blog/my-post`. */
  path: string
  /** Use an absolute document title (skips the root `%s – Name` template). */
  absoluteTitle?: boolean
  type?: "website" | "article" | "profile"
  image?: SocialImageInput
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  tags?: string[]
  firstName?: string
  lastName?: string
  username?: string
  gender?: string
  robots?: Metadata["robots"]
  alternates?: Metadata["alternates"]
}

/**
 * Next.js replaces (does not deep-merge) `openGraph` / `twitter` when a child
 * route defines them — so every page must re-declare siteName, locale, and
 * Twitter handles or they disappear from the HTML.
 */
export function socialOpenGraph(
  openGraph: NonNullable<Metadata["openGraph"]>
): NonNullable<Metadata["openGraph"]> {
  return {
    siteName: SITE_INFO.name,
    locale: OG_LOCALE,
    ...openGraph,
  }
}

export function socialTwitter(
  twitter: NonNullable<Metadata["twitter"]> = {}
): NonNullable<Metadata["twitter"]> {
  return {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    ...twitter,
  }
}

export function simpleOgImage(title: string, description: string): string {
  return `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`
}

export function socialImage(url: string, alt: string) {
  return {
    url,
    width: 1200,
    height: 630,
    alt,
  }
}

function resolveSocialImage(
  image: SocialImageInput | undefined,
  title: string,
  description: string
) {
  if (!image) {
    return socialImage(simpleOgImage(title, description), title)
  }

  if (typeof image === "string") {
    return socialImage(image, title)
  }

  return {
    url: image.url,
    width: image.width ?? 1200,
    height: image.height ?? 630,
    alt: image.alt ?? title,
  }
}

/**
 * Shared page metadata builder — keeps canonical, Open Graph, and Twitter
 * cards consistent across listing and detail routes.
 */
export function createPageMetadata(input: PageMetadataInput): Metadata {
  const {
    title,
    description,
    path,
    absoluteTitle,
    type = "website",
    publishedTime,
    modifiedTime,
    authors,
    tags,
    firstName,
    lastName,
    username,
    gender,
    robots,
    alternates,
  } = input

  const image = resolveSocialImage(input.image, title, description)

  const openGraphBase = {
    title,
    description,
    url: path,
    siteName: SITE_INFO.name,
    locale: OG_LOCALE,
    images: [image],
  }

  const openGraph =
    type === "article"
      ? {
          ...openGraphBase,
          type: "article" as const,
          publishedTime,
          modifiedTime,
          authors,
          tags,
        }
      : type === "profile"
        ? {
            ...openGraphBase,
            type: "profile" as const,
            firstName,
            lastName,
            username,
            gender,
          }
        : {
            ...openGraphBase,
            type: "website" as const,
          }

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      ...alternates,
    },
    openGraph,
    twitter: socialTwitter({
      title,
      description,
      images: [image.url],
    }),
    ...(robots ? { robots } : {}),
  }
}
