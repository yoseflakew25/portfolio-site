/**
 * Square JC favicon / app icon — white slab mark, optional plate fill.
 */

export const BRAND_ICON = {
  ink: "#3a3028",
  white: "#ffffff",
} as const

/** Full flat JC mark (512×256 grid) — same construction as the site mark. */
export const JC_MARK_PATH =
  "M192 0H96V160H192V0ZM192 160H0V256H192V160ZM64 128H0V160H64V128ZM448 0H224V96H448V0ZM320 96H224V160H320V96ZM448 160H224V256H448V160Z"

type BrandIconMarkProps = {
  size: number
  /** Extra inset for larger assets. Kept tiny so the mark fills the plate. */
  padding?: number
  /** Plate fill. Favicon uses transparent; apple-touch needs opaque. */
  background?: string
}

export function BrandIconMark({
  size,
  padding = 0,
  background = "transparent",
}: BrandIconMarkProps) {
  const inset = Math.max(0, padding)
  // Fill the square edge-to-edge (2:1 mark → full width, half height)
  const glyphW = Math.round(size - inset * 2)
  const glyphH = Math.round(glyphW / 2)

  return (
    <div
      style={{
        display: "flex",
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
        background,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 256"
        width={glyphW}
        height={glyphH}
        style={{ display: "flex" }}
      >
        <path fill={BRAND_ICON.white} d={JC_MARK_PATH} />
      </svg>
    </div>
  )
}
