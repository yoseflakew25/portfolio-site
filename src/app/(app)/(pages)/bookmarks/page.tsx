import { Suspense } from "react"
import type { CollectionPage, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { createPageMetadata } from "@/lib/seo"
import { absoluteUrl } from "@/lib/utils"
import {
  PageHeading,
  PageHeadingDescription,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"
import { BookmarkFilters } from "@/features/bookmark/components/bookmark-filters"
import { BookmarkItem } from "@/features/bookmark/components/bookmark-item"
import { BookmarkList } from "@/features/bookmark/components/bookmark-list"
import { BookmarkListFiltered } from "@/features/bookmark/components/bookmark-list-filtered"
import { BOOKMARKS } from "@/features/bookmark/data"
import { sortBookmarksNewestFirst } from "@/features/bookmark/lib/sort"
import {
  BOOKMARK_CATEGORY_TO_PARAM,
  type BookmarkListEntry,
} from "@/features/bookmark/types"

const title = "Bookmarks"
const description =
  "Hand-picked articles, courses, books, and references worth your time."

export const metadata = createPageMetadata({
  title,
  description,
  path: "/bookmarks",
})

const SORTED_BOOKMARKS = sortBookmarksNewestFirst(BOOKMARKS)

function getCollectionPageJsonLd(
  items: { url: string }[]
): WithContext<CollectionPage> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/bookmarks"),
    name: title,
    description,
    url: absoluteUrl("/bookmarks"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: item.url,
      })),
    },
    isPartOf: { "@id": JSON_LD_ID.website },
  }
}

export default function Page() {
  const entries = SORTED_BOOKMARKS.map<BookmarkListEntry>((bookmark) => ({
    url: bookmark.url,
    category: BOOKMARK_CATEGORY_TO_PARAM[bookmark.category],
    card: <BookmarkItem bookmark={bookmark} surface="list" />,
  }))

  return (
    <>
      <JsonLdScript data={getCollectionPageJsonLd(SORTED_BOOKMARKS)} />

      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Bookmarks",
            href: "/bookmarks",
          },
        ])}
      />

      <div className="min-h-svh">
        <PageHeading>
          <PageHeadingTagline>Bookmarks</PageHeadingTagline>
          <PageHeadingTitle>Things worth your time.</PageHeadingTitle>
          <PageHeadingDescription>
            Hand-picked articles, courses, books, and references.
          </PageHeadingDescription>
        </PageHeading>

        <div className="h-4" />

        <div className="screen-line-bottom flex h-px screen-line-bottom-border" />

        <Suspense fallback={<div className="h-12" />}>
          <BookmarkFilters />
        </Suspense>

        <div className="screen-line-top screen-line-bottom screen-line-top-border before:z-1">
          <div className="stripe-divider" />
        </div>

        <Suspense fallback={<BookmarkList entries={entries} />}>
          <BookmarkListFiltered entries={entries} />
        </Suspense>

        <div className="h-4" />
      </div>
    </>
  )
}
