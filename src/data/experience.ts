import type { ExperienceItem } from "./types";

export const experience: ExperienceItem[] = [
  {
    company: "Capgemini",
    location: "Bengaluru, India",
    totalPeriod: "Apr 2023 – Present",
    summary:
      "Enterprise full-stack delivery across React interfaces, Node.js services, PostgreSQL-backed systems, and release workflows.",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Jan 25, 2026 – Present",
        current: true,
        highlights: [],
      },
      {
        title: "Software Engineer",
        period: "Apr 4, 2023 – Jan 25, 2026",
        highlights: [
          "Contributed to the TAMM Government Portal, supporting multilingual UI and API experiences across Arabic and English journeys.",
          "Reduced runtime issues by driving stronger TypeScript adoption across the codebase.",
          "Worked with monitoring and observability tools such as Dynatrace and Kibana.",
          "Contributed to CI/CD workflows and CMS-backed delivery for fast-moving releases.",
        ],
        stack: ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL", "Dynatrace"],
      },
    ],
  },
];
