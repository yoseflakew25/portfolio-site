import Image from "next/image"
import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { HoverMediaPreview } from "@/features/portfolio/components/hover-media-preview"
import {
  getHostname,
  getLinkPreviewImageUrl,
} from "@/features/portfolio/lib/link-preview"

import type { Experience } from "../../types/experiences"
import { ExperiencePositionItem } from "./experience-position-item"

export function ExperienceItem({ experience }: { experience: Experience }) {
  const website = experience.companyWebsite
  const previewSrc = website
    ? getLinkPreviewImageUrl(website, experience.previewImage)
    : (experience.previewImage ?? null)
  const hostname = website ? getHostname(website) : null

  return (
    <div
      id={`experience-${experience.id}`}
      className="group/experience screen-line-bottom scroll-mt-14 space-y-4 py-4"
    >
      <HoverMediaPreview
        src={previewSrc}
        alt={`${experience.companyName} preview`}
      >
        <div className="group/company relative flex items-start gap-3 rounded-sm p-1 hover:bg-accent-muted sm:items-center">
          <div className="flex size-6 shrink-0 items-center justify-center select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-5">
            {experience.companyLogo ? (
              <Image
                src={experience.companyLogo}
                alt={`${experience.companyName} logo`}
                width={24}
                height={24}
                quality={100}
                className="rounded-full grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-hover/experience:grayscale-0"
                unoptimized
                aria-hidden
              />
            ) : (
              (experience.companyIcon ?? (
                <span className="flex size-2 rounded-full bg-border dark:bg-muted-foreground/45" />
              ))
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-x-3 gap-y-1 pr-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-heading text-xl/6 font-semibold tracking-tight">
              {website ? (
                <a
                  className="link"
                  href={addQueryParams(website, UTM_PARAMS)}
                  target="_blank"
                  rel="noopener"
                >
                  {experience.companyName}
                </a>
              ) : (
                experience.companyName
              )}
            </h3>

            <div className="flex min-w-0 items-center gap-3">
              {experience.location && experience.locationType && (
                <dl className="flex min-w-0 items-center gap-1.5 text-sm whitespace-nowrap text-muted-foreground">
                  <dt className="sr-only">Location</dt>
                  <dd className="truncate">{experience.location}</dd>

                  <dt className="sr-only">Location type</dt>
                  <dd>({experience.locationType})</dd>

                  {experience.isCurrentEmployer && (
                    <>
                      <dt className="sr-only">Employment status</dt>
                      <dd>
                        <span className="sr-only">Current</span>
                        <span className="relative flex size-2.5 translate-px items-center justify-center">
                          <span className="absolute inline-flex size-2.5 animate-ping rounded-full bg-info opacity-50" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-info" />
                        </span>
                      </dd>
                    </>
                  )}
                </dl>
              )}

              {website && hostname ? (
                <a
                  className="hidden shrink-0 items-center gap-1 text-sm text-muted-foreground opacity-0 transition-[opacity,color] group-focus-within/company:opacity-100 group-hover/company:opacity-100 hover:text-foreground focus-visible:opacity-100 pointer-fine:flex"
                  href={addQueryParams(website, UTM_PARAMS)}
                  target="_blank"
                  rel="noopener"
                >
                  <span>{hostname}</span>
                  <ArrowUpRightIcon className="size-3.5" />
                  <span className="sr-only">Open company website</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </HoverMediaPreview>

      <div className="relative space-y-4 before:absolute before:left-3 before:h-full before:w-px before:bg-border">
        {experience.positions.map((position) => (
          <ExperiencePositionItem key={position.id} position={position} />
        ))}
      </div>
    </div>
  )
}
