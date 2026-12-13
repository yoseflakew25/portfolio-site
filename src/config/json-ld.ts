import type { Person, WithContext } from "schema-dts"

import { SITE_INFO } from "@/config/site"
import { EDUCATION } from "@/features/portfolio/data/education"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

/**
 * Stable @id anchors so Google can merge JSON-LD nodes across separate
 * <script> blocks (and pages) into a single entity in the Knowledge Graph.
 * The "#fragment" keeps each node id distinct from the page URL itself.
 */
export const JSON_LD_ID = {
  website: `${SITE_INFO.url}/#website`,
  person: `${SITE_INFO.url}/#person`,
} as const

const email = Buffer.from(USER.emailB64, "base64").toString("utf8")

export const personJsonLd: WithContext<Person> = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": JSON_LD_ID.person,
  name: USER.displayName,
  givenName: USER.firstName,
  familyName: USER.lastName,
  alternateName: [USER.username, "Yosef", "yoseflakewdev"],
  identifier: USER.username,
  description: USER.bio,
  jobTitle: USER.jobTitle,
  email,
  image: {
    "@type": "ImageObject",
    url: USER.avatar.startsWith("http")
      ? USER.avatar
      : `${SITE_INFO.url}${USER.avatar}`,
    caption: USER.displayName,
  },
  url: SITE_INFO.url,
  nationality: {
    "@type": "Country",
    name: "Ethiopia",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  homeLocation: {
    "@type": "Place",
    name: USER.address,
  },
  hasOccupation: {
    "@type": "Occupation",
    name: USER.jobTitle,
    occupationLocation: {
      "@type": "City",
      name: "Addis Ababa",
    },
  },
  worksFor: USER.jobs.map((job) => ({
    "@type": "Organization",
    name: job.company,
    url: job.website,
  })),
  alumniOf: EDUCATION.map((item) => ({
    "@type": "EducationalOrganization",
    name: item.school,
  })),
  knowsAbout: [
    "Full-stack engineering",
    "Next.js",
    "TypeScript",
    "React",
    "FastAPI",
    "Product UI",
    "Venture building",
  ],
  // Public profiles opt in via their `sameAs` flag (Knowledge Graph).
  sameAs: SOCIAL_LINKS.filter((link) => link.sameAs).map((link) => link.href),
}
