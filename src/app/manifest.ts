import type { MetadataRoute } from "next"

import { SITE_INFO } from "@/config/site"
import { USER } from "@/features/portfolio/data/user"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${USER.displayName} – ${USER.jobTitle}`,
    short_name: USER.displayName,
    description: SITE_INFO.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f2e9",
    theme_color: "#f8f2e9",
    lang: "en",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  }
}
