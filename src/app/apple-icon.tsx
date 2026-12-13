import { ImageResponse } from "next/og"

import { BRAND_ICON, BrandIconMark } from "@/lib/brand-icon"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  // iOS home-screen icons need an opaque plate; mark still fills the square.
  return new ImageResponse(
    <BrandIconMark size={180} background={BRAND_ICON.ink} />,
    { ...size }
  )
}
