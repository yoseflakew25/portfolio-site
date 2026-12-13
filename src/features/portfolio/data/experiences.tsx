import { CodeXmlIcon, DraftingCompassIcon } from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "pier-5-studios",
    companyName: "Pier 5 Studios",
    companyWebsite: "https://www.pier5studios.com/",
    location: "Remote",
    locationType: "Remote",
    previewImage: "/images/projects/pier-5-studios.png",
    positions: [
      {
        id: "pier-5-studios-1",
        title: "Software Engineer",
        employmentPeriod: {
          start: "12.2026",
        },
        employmentType: "Full-time",
        icon: <CodeXmlIcon />,
        description: `- Building and shipping production software at Pier 5 Studios.
- Working in TypeScript and Next.js with a focus on reliable delivery.`,
        skills: ["TypeScript", "Next.js", "React"],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "yuba",
    companyName: "Yuba",
    companyWebsite: "https://www.yubanow.com/",
    location: "Remote",
    locationType: "Remote",
    previewImage: "/images/projects/yuba.png",
    positions: [
      {
        id: "yuba-1",
        title: "Full-Stack Engineer",
        employmentPeriod: {
          start: "11.2025",
          end: "04.2026",
        },
        employmentType: "Full-time",
        icon: <CodeXmlIcon />,
        description: `- Built an AI-powered venture-building platform helping early-stage African founders validate problems, design value propositions, develop MVPs, and test market assumptions.
- Developed multi-tenant organizational workflows, including invitations, RBAC, team management, onboarding, analytics dashboards, and credit allocation systems.
- Engineered AI-driven research and problem discovery modules that improved founder validation efficiency by 65%.
- Designed structured value proposition systems that reduced value proposition creation time by 45%.
- Implemented secure backend-integrated infrastructure with tenant-aware authorization and workspace isolation for scalable organizational management.`,
        skills: [
          "TypeScript",
          "Next.js",
          "Python",
          "FastAPI",
          "PostgreSQL",
          "Tailwind CSS",
          "shadcn/ui",
          "AI",
        ],
        isExpanded: true,
      },
    ],
  },
  {
    id: "akil",
    companyName: "Akil (by A2SV)",
    companyWebsite: "https://akilconnect.org",
    location: "Remote",
    locationType: "Remote",
    previewImage: "/images/projects/akil.png",
    positions: [
      {
        id: "akil-1",
        title: "Lead Full-Stack Developer",
        employmentPeriod: {
          start: "12.2024",
          end: "10.2025",
        },
        employmentType: "Full-time",
        icon: <CodeXmlIcon />,
        description: `- Led the technical architecture and development of Akil's web platform, ensuring scalability, performance, and security.
- Audited 37 route files and 150+ endpoints, implementing 38 concurrency optimizations, 9 bug fixes, and multiple caching/query improvements to reduce latency and strengthen API reliability.
- Resolved and documented 90+ high-priority and 35+ moderate bugs on the web, improving system stability and reliability.
- Cut page load time by 5 seconds and enhanced SEO by redesigning state management with server-side components and URL-based state handling.
- Upgraded legacy web applications and dependencies to current versions, addressing known security vulnerabilities and improving long-term stability.
- Owned the full development cycle for both backend services and the web application; partnered with clients to refine requirements.`,
        skills: [
          "Next.js",
          "Go",
          "MongoDB",
          "TypeScript",
          "Tailwind CSS",
          "Performance",
          "SEO",
        ],
        isExpanded: true,
      },
    ],
  },
  {
    id: "eskalate",
    companyName: "Eskalate (by A2SV)",
    companyWebsite: "https://eskalate.io",
    location: "Addis Ababa, Ethiopia",
    locationType: "On-site",
    previewImage: "/images/projects/eskalate.png",
    positions: [
      {
        id: "eskalate-1",
        title: "UI/UX Designer & Web Developer",
        employmentPeriod: {
          start: "10.2023",
          end: "11.2024",
        },
        employmentType: "Full-time",
        icon: <DraftingCompassIcon />,
        description: `- Architected a scalable web dashboard and business account system, leading to a 25% increase in business user registrations.
- Accelerated web app performance by 50% through server-side rendering, decreasing TTFB from 1.6s to 0.8s.
- Deployed a centralized logging and monitoring pipeline on GCP, enabling error detection and alerting. Reduced issue resolution time by 50% through automated incident notifications.
- Delivered UI prototypes for 5+ new features, integrating feedback from 20+ beta testers to improve usability and reduce friction before launch.
- Fostered an inclusive team via 70+ code reviews and 10+ walkthroughs.`,
        skills: ["Next.js", "Go", "MongoDB", "Figma", "GCP", "SSR", "UI/UX"],
        isExpanded: true,
      },
    ],
  },
]
