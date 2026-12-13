import { SOURCE_CODE_GITHUB_URL } from "@/config/site"
import { USER } from "@/features/portfolio/data/user"

import packageJson from "../../package.json"

/**
 * Reads deployment metadata (Vercel or Netlify), which is server-side only —
 * do not import this from a client component. Set vars in `.env.local` to
 * preview non-development rendering locally.
 */

const SHORT_SHA_LENGTH = 7

export type BuildEnvironment = "production" | "preview" | "development"

export type BuildInfo = {
  commitShortSha: string | null
  /** Null while running locally, where HEAD is often unpushed. */
  commitUrl: string | null
  environment: BuildEnvironment
  /** YYYY-MM-DD, in the site owner's time zone. */
  date: string
}

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: USER.timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

/** Stamped by `next.config.ts` at build time. */
const BUILD_DATE = dateFormatter.format(
  process.env.BUILD_TIMESTAMP
    ? new Date(process.env.BUILD_TIMESTAMP)
    : new Date()
)

function resolveEnvironment(): BuildEnvironment {
  const vercelEnv = process.env.VERCEL_ENV
  if (vercelEnv === "production" || vercelEnv === "preview") {
    return vercelEnv
  }

  const netlifyContext = process.env.CONTEXT
  if (netlifyContext === "production") {
    return "production"
  }
  if (
    netlifyContext === "deploy-preview" ||
    netlifyContext === "branch-deploy"
  ) {
    return "preview"
  }

  return "development"
}

export function getBuildInfo(): BuildInfo {
  const environment = resolveEnvironment()
  const commitSha = process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.COMMIT_REF

  return {
    commitShortSha: commitSha?.slice(0, SHORT_SHA_LENGTH) ?? null,
    commitUrl:
      commitSha && environment !== "development"
        ? `${SOURCE_CODE_GITHUB_URL}/commit/${commitSha}`
        : null,
    environment,
    date: BUILD_DATE,
  }
}

const STACK_DEPENDENCIES = [
  "next",
  "react",
  "@base-ui/react",
  "shadcn",
  "tailwindcss",
]

const declaredVersions: Record<string, string | undefined> = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
}

/** The stack in npm spec form: `["next@16.3.0", …]`. */
export function getStack(): string[] {
  return STACK_DEPENDENCIES.flatMap((dependency) => {
    // Drops the range prefix, so `^4.3.3` reads as a version.
    const version = declaredVersions[dependency]?.replace(/^[^\d]*/, "")
    return version ? [`${dependency}@${version}`] : []
  })
}
