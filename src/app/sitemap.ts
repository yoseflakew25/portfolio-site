import type { MetadataRoute } from "next"

import { blockCategories } from "@/config/registry"
import { SITE_INFO } from "@/config/site"
import { getAllBlockStaticParams } from "@/lib/blocks"
import { getBlogPosts, getComponentDocs } from "@/features/doc/data/documents"

export const revalidate = false
export const dynamic = "force-static"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const posts = getBlogPosts().map((post) => ({
    url: `${SITE_INFO.url}/blog/${post.slug}`,
    lastModified: new Date(post.metadata.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  const components = getComponentDocs().map((post) => ({
    url: `${SITE_INFO.url}/components/${post.slug}`,
    lastModified: new Date(post.metadata.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }))

  const blockCategoryPages = blockCategories.map((category) => ({
    url: `${SITE_INFO.url}/blocks/${category.name}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.4,
  }))

  const blocks = (await getAllBlockStaticParams()).map(
    ({ category, name }) => ({
      url: `${SITE_INFO.url}/blocks/${category}/${name}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })
  )

  const routes: MetadataRoute.Sitemap = [
    {
      url: SITE_INFO.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_INFO.url}${USER_AVATAR_PATH}`],
    },
    {
      url: `${SITE_INFO.url}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_INFO.url}/components`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_INFO.url}/components/showcase`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_INFO.url}/blocks`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${SITE_INFO.url}/craft`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${SITE_INFO.url}/bookmarks`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.4,
    },
    {
      url: `${SITE_INFO.url}/insights`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_INFO.url}/sponsors`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_INFO.url}/testimonials`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_INFO.url}/timeline`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ]

  return [...routes, ...posts, ...components, ...blockCategoryPages, ...blocks]
}

const USER_AVATAR_PATH = "/images/yosef-lakew.jpg"
