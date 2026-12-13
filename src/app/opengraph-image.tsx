import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { USER } from "@/features/portfolio/data/user"

export const alt = `${USER.displayName} – ${USER.jobTitle}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const YL_MARK_PATH =
  "M0 0H88V100H0V0ZM152 0H240V100H152V0ZM88 84H152V128H88V84ZM72 128H168V256H72V128ZM288 0H384V192H512V256H288V0Z"

export default function OpenGraphImage() {
  const geistSemiBold = readFileSync(
    join(process.cwd(), "src/assets/fonts/Geist-SemiBold.ttf")
  )
  const geistMono = readFileSync(
    join(process.cwd(), "src/assets/fonts/GeistMono-Regular.ttf")
  )

  const bio =
    USER.bio.length > 140 ? `${USER.bio.slice(0, 137).trimEnd()}…` : USER.bio

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
        background: "#f8f2e9",
        color: "#3a3028",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 48,
          border: "1px solid #e2d3c1",
          display: "flex",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 80,
          left: 80,
          display: "flex",
          alignItems: "center",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 256"
          width={120}
          height={60}
        >
          <path fill="#3a3028" d={YL_MARK_PATH} />
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 80,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: "GeistSans",
            fontSize: 64,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {USER.displayName}
        </div>
        <div
          style={{
            fontFamily: "GeistMono",
            fontSize: 28,
            color: "#6e6155",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          {USER.jobTitle}
        </div>
        <div
          style={{
            fontFamily: "GeistMono",
            fontSize: 24,
            color: "#6e6155",
            lineHeight: 1.35,
            maxWidth: 920,
          }}
        >
          {bio}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "GeistSans", data: geistSemiBold, weight: 600 },
        { name: "GeistMono", data: geistMono, weight: 400 },
      ],
    }
  )
}
