import { addQueryParams } from "@/utils/url"
import { FileTextIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  HandwrittenArrow,
  HandwrittenNote,
} from "@/features/portfolio/components/handwritten-note"
import { Panel, PanelContent } from "@/features/portfolio/components/panel"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import {
  RESUME_URL,
  SOCIAL_LINKS,
} from "@/features/portfolio/data/social-links"

export function SocialLinks() {
  return (
    <Panel className="screen-line-bottom-line">
      <h2 className="sr-only">Social links</h2>

      <PanelContent className="py-3 sm:py-3.5">
        <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
          <ul className="flex items-center gap-0.5">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.name}>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <a
                        className="flex size-9 items-center justify-center text-foreground/70 transition-colors hover:text-foreground [&_svg:not([class*='size-'])]:size-4.5"
                        href={addQueryParams(item.href, UTM_PARAMS)}
                        target="_blank"
                        rel="noopener"
                      >
                        {SOCIAL_ICONS[item.name]}
                        <span className="sr-only">{item.title}</span>
                      </a>
                    }
                  />
                  <TooltipContent>
                    {item.title} ({item.handle})
                  </TooltipContent>
                </Tooltip>
              </li>
            ))}
          </ul>

          <span
            className="mx-2 hidden h-4 w-px bg-border sm:block"
            aria-hidden
          />

          <a
            className="inline-flex h-9 items-center gap-1.5 px-1.5 text-sm text-foreground/70 transition-colors hover:text-foreground"
            href={RESUME_URL}
            target="_blank"
            rel="noopener"
          >
            <FileTextIcon className="size-4.5" />
            <span>Résumé</span>
          </a>
        </div>
      </PanelContent>

      <HandwrittenNote
        className="-top-4 right-full mr-4 hidden w-20 flex-col items-end pointer-fine:xl:flex"
        aria-hidden
      >
        <span className="-rotate-6">follow me</span>
        <HandwrittenArrow className="size-7 translate-x-3 -scale-x-100 -rotate-6" />
      </HandwrittenNote>
    </Panel>
  )
}
