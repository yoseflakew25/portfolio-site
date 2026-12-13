"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react"

import { cn } from "@/lib/utils"

type HoverMediaPreviewProps = {
  /** Screenshot / preview image URL. When null, renders children only. */
  src: string | null
  alt?: string
  className?: string
  children: ReactNode
}

/**
 * Desktop hover layer: floating screenshot that tracks the pointer vertically.
 */
export function HoverMediaPreview({
  src,
  alt = "",
  className,
  children,
}: HoverMediaPreviewProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [y, setY] = useState(64)
  const [finePointer, setFinePointer] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)")
    const sync = () => setFinePointer(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  const onEnter = useCallback(() => {
    if (!src || !finePointer) return
    setActive(true)
  }, [src, finePointer])

  const onLeave = useCallback(() => {
    setActive(false)
  }, [])

  const onMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!src || !finePointer || !rootRef.current) return
      const rect = rootRef.current.getBoundingClientRect()
      const nextY = event.clientY - rect.top
      setY(Math.min(Math.max(nextY, 48), rect.height - 48))
    },
    [src, finePointer]
  )

  return (
    <div
      ref={rootRef}
      className={cn("relative", active && "z-20", className)}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
    >
      {children}

      {src && finePointer ? (
        <HoverMediaCard key={src} src={src} alt={alt} visible={active} y={y} />
      ) : null}
    </div>
  )
}

function HoverMediaCard({
  src,
  alt,
  visible,
  y,
}: {
  src: string
  alt: string
  visible: boolean
  y: number
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className={cn(
        "pointer-events-none absolute left-[28%] z-30 w-[min(26rem,72%)] origin-left -translate-y-1/2",
        "transition-[opacity,transform,top] duration-200 ease-out",
        visible
          ? "translate-x-0 scale-100 opacity-100"
          : "translate-x-1 scale-[0.97] opacity-0"
      )}
      style={{ top: y }}
      aria-hidden={!visible}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          "block h-auto w-full rounded-lg object-contain object-top",
          "drop-shadow-[0_20px_40px_rgba(20,12,8,0.28)] dark:drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)]",
          "transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  )
}
