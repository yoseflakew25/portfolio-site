import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { createPageMetadata } from "@/lib/seo"
import {
  PageHeading,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"
import { TimescaleIntroScroll } from "@/registry/components/timescale"
import { Timeline } from "@/features/portfolio/components/timeline"

const title = "Timeline"
const description = "A life in milestones."

export const metadata = createPageMetadata({
  title,
  description,
  path: "/timeline",
})

export default function TimelinePage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Timeline",
            href: "/timeline",
          },
        ])}
      />

      <PageHeading>
        <PageHeadingTagline>Timeline</PageHeadingTagline>
        <PageHeadingTitle>A life in milestones.</PageHeadingTitle>
      </PageHeading>

      <div className="h-4" />
      <div className="screen-line-top h-3" />

      <TimescaleIntroScroll>
        <Timeline orientation="horizontal" className="hidden md:flex" />
      </TimescaleIntroScroll>

      <Timeline orientation="vertical" className="px-4 md:hidden" />

      <div className="screen-line-top h-4" />
    </>
  )
}
