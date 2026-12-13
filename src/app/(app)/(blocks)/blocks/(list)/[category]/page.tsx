import type { Metadata } from "next"
import type { CollectionPage, WithContext } from "schema-dts"

import { blockCategories } from "@/config/registry"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { createPageMetadata } from "@/lib/seo"
import { absoluteUrl } from "@/lib/utils"
import { BlockList } from "@/features/blocks/components/block-list"
import { getBlocks } from "@/features/blocks/data/blocks"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function generateStaticParams() {
  return blockCategories.map((category) => ({
    category: category.name,
  }))
}

export async function generateMetadata({
  params,
}: PageProps<"/blocks/[category]">): Promise<Metadata> {
  const { category } = await params

  const item = blockCategories.find((item) => item.name === category)

  if (!item) {
    return {}
  }

  return createPageMetadata({
    title: item.title,
    description: item.description,
    path: `/blocks/${item.name}`,
  })
}

function getCollectionPageJsonLd(
  category: { name: string; title: string; description: string },
  blocks: ReturnType<typeof getBlocks>
): WithContext<CollectionPage> {
  const categoryUrl = `/blocks/${category.name}`

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl(categoryUrl),
    name: category.title,
    description: category.description,
    url: absoluteUrl(categoryUrl),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: blocks.length,
      itemListElement: blocks.map((block, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/blocks/${category.name}/${block.name}`),
      })),
    },
    isPartOf: {
      "@type": "CollectionPage",
      "@id": absoluteUrl("/blocks"),
      name: "Blocks",
      url: absoluteUrl("/blocks"),
    },
  }
}

export default async function BlocksPage({
  params,
}: PageProps<"/blocks/[category]">) {
  const { category } = await params

  const blocks = getBlocks(category)

  const categoryItem = blockCategories.find((item) => item.name === category)

  return (
    <>
      {categoryItem && (
        <JsonLdScript data={getCollectionPageJsonLd(categoryItem, blocks)} />
      )}

      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Blocks",
            href: "/blocks",
          },
          {
            name: categoryItem?.title || category,
            href: `/blocks/${category}`,
          },
        ])}
      />

      <BlockList blocks={blocks} showAds />
    </>
  )
}
