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
 * Desktop hover layer: dimmed row already handled by children; this mounts the
 * floating media card (with zigzag footer) that tracks the pointer vertically.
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
        "pointer-events-none absolute left-[38%] z-30 w-[min(17.5rem,52%)] origin-left -translate-y-1/2",
        "transition-[opacity,transform,top] duration-200 ease-out",
        visible
          ? "translate-x-0 scale-100 opacity-100"
          : "translate-x-1 scale-[0.97] opacity-0"
      )}
      style={{ top: y }}
      aria-hidden={!visible}
    >
      <div
        className={cn(
          "overflow-hidden rounded-xl bg-background shadow-[0_18px_50px_-12px_rgba(60,40,20,0.35)]",
          "ring-1 ring-foreground/10"
        )}
      >
        <div className="relative aspect-16/10 bg-[color-mix(in_oklab,var(--p-accent)_8%,var(--background))]">
          {}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={cn(
              "size-full object-cover object-top transition-opacity duration-300",
              loaded ? "opacity-100" : "opacity-0"
            )}
          />
        </div>
        <ZigzagEdge />
      </div>
    </div>
  )
}

/** Terracotta sawtooth strip along the card footer — matches the reference UI. */
function ZigzagEdge() {
  const pattern = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="8" viewBox="0 0 10 8">
      <path d="M0 0 H10 V2 L5 7 L0 2 Z" fill="#f8f2e9"/>
      <path d="M0 2 L5 7 L10 2" fill="none" stroke="#c97e62" stroke-width="1.25" stroke-linejoin="miter"/>
    </svg>`
  )

  return (
    <div
      className="h-2 w-full bg-[#f8f2e9]"
      style={{
        backgroundImage: `url("data:image/svg+xml,${pattern}")`,
        backgroundRepeat: "repeat-x",
        backgroundPosition: "bottom",
        backgroundSize: "10px 8px",
      }}
      aria-hidden
    />
  )
}
