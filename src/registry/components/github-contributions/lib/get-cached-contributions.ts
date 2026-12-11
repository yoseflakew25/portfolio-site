import { unstable_cache } from "next/cache"

import type { Activity } from "@/registry/components/contribution-graph"

type GitHubContributionsResponse = {
  contributions?: Activity[]
  total?: Record<string, number>
  error?: string
}

const JOGRUBER_API =
  process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL ||
  "https://github-contributions-api.jogruber.de/v4"

/** How many calendar years to offer in the year sidebar (including the current year). */
const YEAR_WINDOW = 6

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
  "0": 0,
  "1": 1,
  "2": 2,
  "3": 3,
  "4": 4,
}

export type ContributionPeriod = {
  /** Calendar year, or `"last"` for the rolling last-365-days window. */
  key: number | "last"
  label: string
  total: number
  contributions: Activity[]
}

export type ContributionOverview = {
  /** Primary / display handle (first profile when aggregated). */
  username: string
  /** All profiles included in the overview (length > 1 when aggregated). */
  usernames: string[]
  periods: ContributionPeriod[]
  /** Preferred initial selection — rolling last year when available. */
  defaultKey: number | "last"
}

export const getCachedContributions = unstable_cache(
  async (username: string) => {
    const overview = await getCachedContributionOverview(username)
    const period =
      overview.periods.find((item) => item.key === overview.defaultKey) ??
      overview.periods[0]
    return period?.contributions ?? []
  },
  ["github-contributions-v5"],
  { revalidate: 86400 }
)

export const getCachedContributionOverview = unstable_cache(
  async (username: string): Promise<ContributionOverview> => {
    const currentYear = new Date().getFullYear()
    const years = Array.from(
      { length: YEAR_WINDOW },
      (_, index) => currentYear - index
    )

    const [last, ...yearly] = await Promise.all([
      fetchPeriodBase(username, "last"),
      ...years.map((year) => fetchPeriodBase(username, year)),
    ])

    const yearPeriods = yearly
      .filter(
        (period): period is ContributionPeriod & { key: number } =>
          typeof period.key === "number"
      )
      .sort((a, b) => b.key - a.key)

    const periods = await attachPrivateCommits(username, [last, ...yearPeriods])

    const mergedLast = periods.find((period) => period.key === "last") ?? last
    const mergedYears = periods.filter(
      (period): period is ContributionPeriod & { key: number } =>
        typeof period.key === "number"
    )

    return {
      username,
      usernames: [username],
      periods,
      defaultKey:
        mergedLast.contributions.length > 0
          ? "last"
          : (mergedYears.find((period) => period.contributions.length > 0)
              ?.key ?? "last"),
    }
  },
  ["github-contributions-overview-v5"],
  { revalidate: 86400 }
)

/**
 * Fetch and merge contribution calendars from multiple GitHub profiles.
 * Day counts are summed; levels are recomputed from the combined distribution.
 */
export async function getAggregatedContributionOverview(
  usernames: string[]
): Promise<ContributionOverview> {
  const unique = [
    ...new Set(usernames.map((name) => name.trim()).filter(Boolean)),
  ]

  if (unique.length === 0) {
    return {
      username: "",
      usernames: [],
      periods: [],
      defaultKey: "last",
    }
  }

  if (unique.length === 1) {
    return getCachedContributionOverview(unique[0])
  }

  const overviews = await Promise.all(
    unique.map((name) => getCachedContributionOverview(name))
  )

  return mergeContributionOverviews(overviews)
}

export function mergeContributionOverviews(
  overviews: ContributionOverview[]
): ContributionOverview {
  const usernames = overviews.flatMap((overview) => overview.usernames)
  const primary = usernames[0] ?? ""

  const periodKeys: Array<number | "last"> = []
  const seen = new Set<string>()
  for (const overview of overviews) {
    for (const period of overview.periods) {
      const id = String(period.key)
      if (seen.has(id)) continue
      seen.add(id)
      periodKeys.push(period.key)
    }
  }

  const periods = periodKeys.map((key) => {
    const matching = overviews
      .map((overview) => overview.periods.find((period) => period.key === key))
      .filter((period): period is ContributionPeriod => Boolean(period))

    const contributions = mergeActivities(
      matching.map((period) => period.contributions)
    )
    const total = contributions.reduce((sum, day) => sum + day.count, 0)

    return {
      key,
      label: key === "last" ? "Last year" : String(key),
      total,
      contributions,
    } satisfies ContributionPeriod
  })

  const last = periods.find((period) => period.key === "last")
  const yearWithData = periods.find(
    (period) =>
      typeof period.key === "number" && period.contributions.length > 0
  )

  return {
    username: primary,
    usernames,
    periods,
    defaultKey:
      last && last.contributions.length > 0
        ? "last"
        : (yearWithData?.key ?? "last"),
  }
}

function mergeActivities(lists: Activity[][]): Activity[] {
  const byDate = new Map<string, number>()

  for (const list of lists) {
    for (const day of list) {
      byDate.set(day.date, (byDate.get(day.date) ?? 0) + day.count)
    }
  }

  const contributions: Activity[] = [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => ({ date, count, level: 0 }))

  return assignQuartileLevels(contributions)
}

/** Recompute GitHub-style 0–4 levels from the combined count distribution. */
function assignQuartileLevels(contributions: Activity[]): Activity[] {
  const positive = contributions
    .map((day) => day.count)
    .filter((count) => count > 0)
    .sort((a, b) => a - b)

  if (positive.length === 0) {
    return contributions.map((day) => ({ ...day, level: 0 }))
  }

  const quantile = (p: number) => {
    const index = Math.floor((positive.length - 1) * p)
    return positive[index] ?? 0
  }

  const q1 = quantile(0.25)
  const q2 = quantile(0.5)
  const q3 = quantile(0.75)

  return contributions.map((day) => {
    if (day.count <= 0) return { ...day, level: 0 }
    if (day.count <= q1) return { ...day, level: 1 }
    if (day.count <= q2) return { ...day, level: 2 }
    if (day.count <= q3) return { ...day, level: 3 }
    return { ...day, level: 4 }
  })
}

async function fetchPeriodBase(
  username: string,
  year: number | "last"
): Promise<ContributionPeriod> {
  const fromGraphql = await fetchFromGraphQL(username, year)
  if (fromGraphql) return fromGraphql

  const fromHtml = await fetchFromGitHubHtml(username, year)
  if (fromHtml) return fromHtml

  return fetchFromJogruber(username, year)
}

/** Fetch private commits once, then fold them into every period. */
async function attachPrivateCommits(
  username: string,
  periods: ContributionPeriod[]
): Promise<ContributionPeriod[]> {
  const token = process.env.GITHUB_API_TOKEN
  if (!token) return periods

  const viewerLogin = await getViewerLogin(token)
  if (!viewerLogin || viewerLogin !== username) return periods

  try {
    const earliest = periods.reduce((min, period) => {
      const { from } = periodRange(period.key)
      return from < min ? from : min
    }, periodRange("last").from)
    const latest = periods.reduce((max, period) => {
      const { to } = periodRange(period.key)
      return to > max ? to : max
    }, periodRange("last").to)

    if (await officialCalendarIncludesPrivate(token, earliest, latest)) {
      return periods
    }

    const privateEntries = await getCachedPrivateCommitCounts(
      viewerLogin,
      earliest,
      latest
    )
    const privateByDay = new Map(privateEntries)
    if (privateByDay.size === 0) return periods

    return periods.map((period) => overlayPrivateCounts(period, privateByDay))
  } catch {
    return periods
  }
}

function overlayPrivateCounts(
  period: ContributionPeriod,
  privateByDay: Map<string, number>
): ContributionPeriod {
  const { from, to } = periodRange(period.key)
  const fromDay = from.slice(0, 10)
  const toDay = to.slice(0, 10)

  const byDate = new Map(
    period.contributions.map((day) => [day.date, day.count] as const)
  )

  let added = 0
  for (const [date, count] of privateByDay) {
    if (date < fromDay || date > toDay) continue
    byDate.set(date, (byDate.get(date) ?? 0) + count)
    added += count
  }

  if (added === 0) return period

  const contributions = assignQuartileLevels(
    [...byDate.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({ date, count, level: 0 }))
  )
  const total = contributions.reduce((sum, day) => sum + day.count, 0)

  return {
    ...period,
    total,
    contributions,
  }
}

const getCachedPrivateCommitCounts = unstable_cache(
  async (login: string, from: string, to: string) => {
    const token = process.env.GITHUB_API_TOKEN
    if (!token) return [] as Array<[string, number]>

    const map = await fetchPrivateCommitCounts(token, login, from, to)
    return [...map.entries()]
  },
  ["github-private-commits-v1"],
  { revalidate: 86400 }
)

/**
 * Official GitHub GraphQL calendar — matches the profile when
 * `GITHUB_API_TOKEN` is set (includes private contributions for the token owner
 * when that option is enabled on the GitHub profile).
 */
async function fetchFromGraphQL(
  username: string,
  year: number | "last"
): Promise<ContributionPeriod | null> {
  const token = process.env.GITHUB_API_TOKEN
  if (!token) return null

  const { from, to } = periodRange(year)
  const viewerLogin = await getViewerLogin(token)
  const useViewer = viewerLogin !== null && viewerLogin === username

  const query = useViewer
    ? `
    query($from: DateTime!, $to: DateTime!) {
      viewer {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `
    : `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `

  try {
    const json = await githubGraphql<{
      viewer?: {
        contributionsCollection?: {
          contributionCalendar?: GraphQLCalendar
        }
      }
      user?: {
        contributionsCollection?: {
          contributionCalendar?: GraphQLCalendar
        }
      }
    }>(token, query, useViewer ? { from, to } : { login: username, from, to })

    if (!json) return null

    const calendar = useViewer
      ? json.data?.viewer?.contributionsCollection?.contributionCalendar
      : json.data?.user?.contributionsCollection?.contributionCalendar
    if (!calendar) return null

    return calendarToPeriod(year, calendar)
  } catch {
    return null
  }
}

type GraphQLCalendar = {
  totalContributions: number
  weeks: Array<{
    contributionDays: Array<{
      date: string
      contributionCount: number
      contributionLevel: string
    }>
  }>
}

function calendarToPeriod(
  year: number | "last",
  calendar: GraphQLCalendar
): ContributionPeriod {
  const contributions: Activity[] = calendar.weeks.flatMap((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVEL_MAP[day.contributionLevel] ?? 0,
    }))
  )

  return {
    key: year,
    label: year === "last" ? "Last year" : String(year),
    total: calendar.totalContributions,
    contributions,
  }
}

async function officialCalendarIncludesPrivate(
  token: string,
  from: string,
  to: string
): Promise<boolean> {
  const json = await githubGraphql<{
    viewer?: {
      contributionsCollection?: {
        commitContributionsByRepository?: Array<{
          repository?: { isPrivate?: boolean }
        }>
      }
    }
  }>(
    token,
    `
    query($from: DateTime!, $to: DateTime!) {
      viewer {
        contributionsCollection(from: $from, to: $to) {
          commitContributionsByRepository(maxRepositories: 100) {
            repository { isPrivate }
          }
        }
      }
    }
  `,
    { from, to }
  )

  const rows =
    json?.data?.viewer?.contributionsCollection
      ?.commitContributionsByRepository ?? []
  return rows.some((row) => row.repository?.isPrivate)
}

async function fetchPrivateCommitCounts(
  token: string,
  login: string,
  from: string,
  to: string
): Promise<Map<string, number>> {
  const viewer = await githubGraphql<{
    viewer?: { id?: string }
  }>(token, `query { viewer { id } }`, {})
  const authorId = viewer?.data?.viewer?.id
  if (!authorId) return new Map()

  const since = from
  const until = to
  const byDay = new Map<string, number>()
  let repoCursor: string | null = null

  type PrivateRepoNode = {
    isPrivate?: boolean
    isFork?: boolean
    defaultBranchRef?: {
      target?: {
        history?: {
          nodes?: Array<{ committedDate?: string } | null> | null
        }
      }
    }
  }

  type PrivateReposConnection = {
    pageInfo?: { hasNextPage?: boolean; endCursor?: string | null }
    nodes?: Array<PrivateRepoNode | null>
  }

  type PrivateReposQuery = {
    user?: { repositories?: PrivateReposConnection }
  }

  for (let page = 0; page < 5; page++) {
    const json: { data?: PrivateReposQuery; errors?: unknown } | null =
      await githubGraphql<PrivateReposQuery>(
        token,
        `
      query(
        $login: String!
        $since: GitTimestamp!
        $authorId: ID!
        $repoCursor: String
      ) {
        user(login: $login) {
          repositories(
            first: 50
            after: $repoCursor
            privacy: PRIVATE
            isFork: false
            ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
            orderBy: { field: PUSHED_AT, direction: DESC }
          ) {
            pageInfo { hasNextPage endCursor }
            nodes {
              isPrivate
              isFork
              defaultBranchRef {
                target {
                  ... on Commit {
                    history(
                      first: 100
                      since: $since
                      author: { id: $authorId }
                    ) {
                      nodes { committedDate }
                    }
                  }
                }
              }
            }
          }
        }
      }
    `,
        { login, since, authorId, repoCursor }
      )

    const repos: PrivateReposConnection | undefined =
      json?.data?.user?.repositories
    if (!repos) break

    for (const repo of repos.nodes ?? []) {
      if (!repo?.isPrivate || repo.isFork) continue
      for (const node of repo.defaultBranchRef?.target?.history?.nodes ?? []) {
        const committed = node?.committedDate
        if (!committed) continue
        if (committed < since || committed > until) continue
        const date = committed.slice(0, 10)
        byDay.set(date, (byDay.get(date) ?? 0) + 1)
      }
    }

    if (!repos.pageInfo?.hasNextPage) break
    repoCursor = repos.pageInfo.endCursor ?? null
    if (!repoCursor) break
  }

  return byDay
}

let viewerLoginPromise: Promise<string | null> | null = null

function getViewerLogin(token: string): Promise<string | null> {
  if (!viewerLoginPromise) {
    viewerLoginPromise = (async () => {
      const json = await githubGraphql<{ viewer?: { login?: string } }>(
        token,
        `query { viewer { login } }`,
        {}
      )
      return json?.data?.viewer?.login ?? null
    })()
  }
  return viewerLoginPromise
}

async function githubGraphql<T>(
  token: string,
  query: string,
  variables: Record<string, unknown>
): Promise<{ data?: T; errors?: unknown } | null> {
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 86400 },
    })

    if (!res.ok) return null
    return (await res.json()) as { data?: T; errors?: unknown }
  } catch {
    return null
  }
}

/**
 * Scrape the public contributions calendar from github.com — same numbers
 * visitors see on the profile without being logged in.
 */
async function fetchFromGitHubHtml(
  username: string,
  year: number | "last"
): Promise<ContributionPeriod | null> {
  const url =
    year === "last"
      ? `https://github.com/users/${username}/contributions`
      : `https://github.com/users/${username}/contributions?from=${year}-01-01&to=${year}-12-31`

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; YosefLakewPortfolio/1.0; +https://yoseflakew.com)",
        Accept: "text/html",
      },
      next: { revalidate: 86400 },
    })

    if (!res.ok) return null

    const html = await res.text()
    const contributions = parseGitHubContributionsHtml(html)
    if (contributions.length === 0) return null

    const total = contributions.reduce((sum, day) => sum + day.count, 0)

    return {
      key: year,
      label: year === "last" ? "Last year" : String(year),
      total,
      contributions,
    }
  } catch {
    return null
  }
}

function parseGitHubContributionsHtml(html: string): Activity[] {
  const cells = [
    ...html.matchAll(
      /data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="(contribution-day-component-[^"]+)"[^>]*data-level="(\d+)"/g
    ),
  ]

  const idToMeta = new Map<string, { date: string; level: number }>()
  for (const match of cells) {
    idToMeta.set(match[2], {
      date: match[1],
      level: Number(match[3]) || 0,
    })
  }

  // Fallback if attribute order differs
  if (idToMeta.size === 0) {
    for (const match of html.matchAll(
      /id="(contribution-day-component-[^"]+)"[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d+)"/g
    )) {
      idToMeta.set(match[1], {
        date: match[2],
        level: Number(match[3]) || 0,
      })
    }
  }

  const tips = [
    ...html.matchAll(
      /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g
    ),
  ]

  const byDate = new Map<string, Activity>()

  for (const tip of tips) {
    const meta = idToMeta.get(tip[1])
    if (!meta) continue
    const text = tip[2].replace(/<[^>]+>/g, "").trim()
    const parsed = text.match(/^(No|\d+) contributions? on /)
    const count =
      !parsed || parsed[1] === "No" ? 0 : Number(parsed[1].replace(/,/g, ""))

    byDate.set(meta.date, {
      date: meta.date,
      count,
      level: meta.level,
    })
  }

  // If tooltips failed, still return level-only rows so the graph renders
  if (byDate.size === 0) {
    for (const meta of idToMeta.values()) {
      byDate.set(meta.date, {
        date: meta.date,
        count: meta.level, // approximate; better than empty
        level: meta.level,
      })
    }
  }

  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date))
}

async function fetchFromJogruber(
  username: string,
  year: number | "last"
): Promise<ContributionPeriod> {
  const query = year === "last" ? "last" : String(year)

  try {
    const res = await fetch(`${JOGRUBER_API}/${username}?y=${query}`, {
      next: { revalidate: 86400 },
    })

    if (!res.ok) return emptyPeriod(year)

    const data = (await res.json()) as GitHubContributionsResponse
    if (data.error) return emptyPeriod(year)

    const contributions = data.contributions ?? []
    const totalFromApi =
      year === "last" ? data.total?.lastYear : data.total?.[String(year)]

    const total =
      typeof totalFromApi === "number"
        ? totalFromApi
        : contributions.reduce((sum, day) => sum + day.count, 0)

    return {
      key: year,
      label: year === "last" ? "Last year" : String(year),
      total,
      contributions,
    }
  } catch {
    return emptyPeriod(year)
  }
}

function periodRange(year: number | "last"): { from: string; to: string } {
  if (year === "last") {
    const to = new Date()
    const from = new Date(to)
    from.setUTCFullYear(from.getUTCFullYear() - 1)
    return {
      from: from.toISOString(),
      to: to.toISOString(),
    }
  }

  return {
    from: `${year}-01-01T00:00:00.000Z`,
    to: `${year}-12-31T23:59:59.999Z`,
  }
}

function emptyPeriod(year: number | "last"): ContributionPeriod {
  return {
    key: year,
    label: year === "last" ? "Last year" : String(year),
    total: 0,
    contributions: [],
  }
}
