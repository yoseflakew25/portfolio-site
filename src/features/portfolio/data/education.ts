import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "aastu",
    school: "Addis Ababa Science and Technology University",
    degree: "Bachelor's degree",
    fieldOfStudy: "Software Engineering — CGPA 3.59",
    period: {
      start: "09.2019",
      end: "07.2024",
    },
    description: `- Graduated Cum Laude — ranked top in the Software Engineering Department.
- Relevant coursework: Programming (C++), Object Oriented Programming (Java), Networking, Distributed Systems, Computer Security, Data Structures and Algorithms.
- Co-Founder — Software Engineering Association, AASTU; organized university tech events.`,
    skills: [
      "C++",
      "Java",
      "DSA",
      "Distributed Systems",
      "Computer Security",
      "Networking",
      "Software Engineering",
    ],
    isExpanded: true,
  },
  {
    id: "a2sv",
    school: "Africa To Silicon Valley (A2SV) — Backed by Google",
    degree: "Intensive program",
    fieldOfStudy: "Data Structures and Algorithms",
    period: {
      start: "10.2022",
      end: "08.2023",
    },
    description: `- Completed an intensive program: year one focused on data structures and algorithms through complex problem solving; year two emphasized software engineering and system design.
- Solved 700+ problems on LeetCode and Codeforces.`,
    skills: ["DSA", "Algorithms", "System Design", "Problem Solving"],
    isExpanded: true,
  },
]
