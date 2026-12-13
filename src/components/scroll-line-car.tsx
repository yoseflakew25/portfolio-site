"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

/**
 * Sports car that drives down the right content border.
 * Border = road; wheels sit on it, body hangs outside.
 */
export function ScrollLineCar() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const [travel, setTravel] = useState({ start: 56, end: 700 })

  useEffect(() => {
    const readPx = (value: string, fallback: number) => {
      const probe = document.createElement("div")
      probe.style.cssText = `position:absolute;visibility:hidden;height:${value}`
      document.body.appendChild(probe)
      const px = probe.getBoundingClientRect().height || fallback
      probe.remove()
      return px
    }

    const update = () => {
      const header = readPx("var(--header-height)", 56)
      const fade = readPx("var(--fade-bottom-height)", 96)
      const carLength = 64
      setTravel({
        start: header + 12,
        end: Math.max(header + 12, window.innerHeight - fade - carLength),
      })
    }

    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const y = useTransform(scrollYProgress, [0, 1], [travel.start, travel.end])

  if (reduceMotion) {
    return null
  }

  return (
    <motion.span
      className="pointer-events-none fixed top-0 z-30 hidden h-16 w-8 xl:block"
      style={{
        left: "calc(50% + var(--content-max) / 2)",
        y,
      }}
      aria-hidden
    >
      {/*
        Side-view icon, rotated 90° CW so the nose points down.
        Origin at the tire contact line → wheels stay on the border (road).
      */}
      <span className="flex size-full origin-[0%_100%] rotate-90 items-end">
        <SportsCarIcon className="h-8 w-16 shrink-0 text-foreground" />
      </span>
    </motion.span>
  )
}

/**
 * Sports-car side profile from Material Design Icons (Apache-2.0).
 * Cropped tight so tires sit on the viewBox edge (= the road after rotate).
 */
function SportsCarIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="1 8.2 22 10.3"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12,8.5H7L4,11H3C1.89,11 1,11.89 1,13V16H3.17C3.6,17.2 4.73,18 6,18C7.27,18 8.4,17.2 8.82,16H15.17C15.6,17.2 16.73,18 18,18C19.27,18 20.4,17.2 20.82,16H23V15C23,13.89 21.97,13.53 21,13L12,8.5M5.25,12L7.5,10H11.5L15.5,12H5.25M6,13.5A1.5,1.5 0 0,1 7.5,15A1.5,1.5 0 0,1 6,16.5A1.5,1.5 0 0,1 4.5,15A1.5,1.5 0 0,1 6,13.5M18,13.5A1.5,1.5 0 0,1 19.5,15A1.5,1.5 0 0,1 18,16.5A1.5,1.5 0 0,1 16.5,15A1.5,1.5 0 0,1 18,13.5Z" />
    </svg>
  )
}

export default ScrollLineCar
