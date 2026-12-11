import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "apptus",
    title: "Apptus",
    period: {
      start: "01.2026",
    },
    link: "https://github.com/yoseflakew25",
    skills: [
      "Full-Stack",
      "AI",
      "Next.js",
      "Applicant Selection",
      "Human-in-the-loop",
    ],
    description: `Human-governed, AI-powered applicant selection platform for incubators, accelerators, launchpads, and grant programs.
- Organizations define the opportunity and ideal candidate, then build the application form from their own questions or AI-suggested ones.
- Rubric-based evaluation scores and ranks every submission on arrival, with evidence-linked scores forming a full audit trail.
- Public and invitation-only application links, live applicant-pool analytics, and on-demand initial due diligence.
- Human-in-the-loop decision workflow: reviewers make every final call; AI drafts outcome emails only after sign-off.`,
    isExpanded: true,
  },
  {
    id: "yuba",
    title: "Yuba",
    period: {
      start: "11.2025",
      end: "04.2026",
    },
    link: "https://yoseflakew.com",
    skills: [
      "Next.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Tailwind CSS",
      "shadcn/ui",
      "AI",
    ],
    description: `AI-powered operating system for venture building in Africa — guiding founders from ambiguous ideas to validated startups.
- Problem Discovery, Value Proposition Design, MVP & Business Model Development, and Market Validation modules.
- Evidence-backed workflows for interviews, validation reports, BMC/PRD generation, and go-to-market tracking.`,
    isExpanded: true,
  },
  {
    id: "eskalate",
    title: "Eskalate",
    period: {
      start: "10.2023",
      end: "11.2024",
    },
    link: "https://eskalate.io",
    skills: ["Next.js", "Go", "MongoDB", "Tailwind CSS", "Talent Platform"],
    description: `Talent and project delivery platform backed by the A2SV training backbone — connecting companies with Africa's top AI-ready software developers.
- Talent outsourcing, dedicated project delivery pods, and AI data & evaluation staffing.`,
  },
  {
    id: "akil",
    title: "Akil",
    period: {
      start: "12.2024",
      end: "10.2025",
    },
    link: "https://akilconnect.org",
    skills: ["Next.js", "Go", "MongoDB", "Tailwind CSS", "Recruitment"],
    description: `Unified opportunity discovery and talent recruitment platform for organizations and young African talent.
- AI-assisted opportunity posting, application management, smart matching, and real-time tracking.`,
  },
  {
    id: "dicdo",
    title: "DICDO",
    period: {
      start: "01.2024",
    },
    link: "https://dicdodd-landing-page.vercel.app",
    skills: ["Next.js", "Tailwind CSS", "NGO", "Landing Page"],
    description: `Landing site for Dire Integrated Community Development Organization — programs, impact metrics, stories, partners, donations, and contact.`,
  },
  {
    id: "ordo",
    title: "Ordo",
    period: {
      start: "01.2023",
    },
    link: "https://github.com/yoseflakew25",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Convex",
      "Tailwind CSS",
      "Productivity",
    ],
    description: `All-in-one personal productivity workspace — notes, tasks, habits, and Notion-style databases.
- BlockNote editor, Kanban board, habit streaks, ⌘K search, OTP auth, and public note publishing.`,
  },
  {
    id: "qr-code-generator",
    title: "QR Code Generator",
    period: {
      start: "01.2023",
    },
    link: "https://qr-code-generator-two-henna.vercel.app",
    skills: ["React", "Next.js", "Tailwind CSS", "Open Source"],
    description:
      "Free, open-source QR code generator (web + Chrome extension). Generate, download, and share instantly — no sign-up, no tracking.",
  },
]
