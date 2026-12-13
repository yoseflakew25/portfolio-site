import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon, BoxIcon, InfinityIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { IconTile } from "@/components/ui/icon-tile"
import { Tag } from "@/components/ui/tag"
import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "@/components/collapsible-animated"
import { Markdown } from "@/components/markdown"
import { HoverMediaPreview } from "@/features/portfolio/components/hover-media-preview"
import {
  getHostname,
  getLinkPreviewImageUrl,
} from "@/features/portfolio/lib/link-preview"

import type { Project } from "../../types/projects"

export function ProjectItem({
  className,
  project,
}: {
  className?: string
  project: Project
}) {
  const { start, end } = project.period
  const isOngoing = !end
  const isSinglePeriod = end === start
  const previewSrc = project.link
    ? getLinkPreviewImageUrl(project.link, project.previewImage)
    : (project.previewImage ?? null)
  const hostname = project.link ? getHostname(project.link) : null
  const href = project.link ? addQueryParams(project.link, UTM_PARAMS) : null

  return (
    <Collapsible className={className} defaultOpen={project.isExpanded}>
      <HoverMediaPreview src={previewSrc} alt={`${project.title} preview`}>
        <div className="group/project relative flex items-center hover:bg-accent-muted">
          <IconTile className="mx-4">{project.icon ?? <BoxIcon />}</IconTile>

          <div className="flex flex-1 items-center gap-2 border-l border-dashed border-line p-4">
            <div className="flex-1">
              <h3 className="mb-1 font-heading leading-snug font-semibold tracking-tight text-balance">
                {href ? (
                  <a
                    className="relative z-1 link"
                    href={href}
                    target="_blank"
                    rel="noopener"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>

              <dl className="text-sm text-muted-foreground">
                <dt className="sr-only">Period</dt>
                <dd className="flex items-center gap-0.5">
                  <span>{start}</span>
                  {!isSinglePeriod && (
                    <>
                      <span className="font-mono">—</span>
                      {isOngoing ? (
                        <InfinityIcon
                          className="size-4.5 translate-y-[0.5px]"
                          aria-label="Present"
                        />
                      ) : (
                        <span>{end}</span>
                      )}
                    </>
                  )}
                </dd>
              </dl>
            </div>

            {href && hostname ? (
              <a
                className="relative z-1 mr-1 flex max-w-40 shrink-0 items-center gap-1 text-sm text-muted-foreground opacity-0 transition-[opacity,color] group-focus-within/project:opacity-100 group-hover/project:opacity-100 hover:text-foreground focus-visible:opacity-100 pointer-coarse:opacity-100"
                href={href}
                target="_blank"
                rel="noopener"
              >
                <span className="truncate">{hostname}</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" />
                <span className="sr-only">Open project</span>
              </a>
            ) : null}

            <CollapsibleTrigger className="relative z-1 shrink-0 text-muted-foreground [&_svg]:size-4">
              <CollapsibleChevronsUpDownIcon duration={0.15} />
              <span className="sr-only">Toggle {project.title} details</span>
            </CollapsibleTrigger>
          </div>
        </div>
      </HoverMediaPreview>

      <CollapsibleContent className="overflow-hidden">
        <div className="space-y-4 border-t border-line p-4">
          {project.description && (
            <div className="typeset typeset-description">
              <Markdown>{project.description}</Markdown>
            </div>
          )}

          {project.skills.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {project.skills.map((skill, index) => (
                <li key={index} className="flex">
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
