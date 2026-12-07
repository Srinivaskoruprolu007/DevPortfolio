import CVAI from "../Assets/CVAI.png";
import Gatherly from "../Assets/Gatherly.png";
import TAMM from "../Assets/TAMM.jpg";
import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "gatherly",
    title: "Gatherly",
    eyebrow: "Personal product",
    impact: "AI-assisted research and bookmarking workflow for content-heavy teams",
    description:
      "A knowledge library for saving, organizing, and processing links with AI summaries and tags.",
    achievements: [
      "Reached 95+ Lighthouse scores while keeping the interface fast on desktop and mobile.",
      "Handled 1,000+ bookmarks with sub-second reads using Prisma, Neon, and Redis-backed patterns.",
      "Integrated AI summarization and tagging to reduce manual organization work.",
      "Shipped with SEO, Open Graph, and PWA essentials for production readiness.",
    ],
    tags: [
      "React 19",
      "TanStack Start",
      "Prisma",
      "Neon",
      "OpenRouter",
      "Redis",
    ],
    image: Gatherly,
    imageAlt:
      "Gatherly app — knowledge library for capturing, organizing, and summarizing web content with AI",
    github: "https://github.com/Srinivaskoruprolu007/gatherly",
    demo: "https://gatherly-bice.vercel.app/",
    demoLabel: "Live app",
    featured: true,
  },
  {
    id: "product-store-pern",
    title: "Product Store PERN",
    eyebrow: "Full-stack build",
    impact: "CRUD commerce app focused on backend structure and API quality",
    description:
      "A product management storefront focused on REST APIs, relational data, and clean frontend-backend integration.",
    achievements: [
      "Built RESTful endpoints with fast response times and predictable validation behavior.",
      "Used PostgreSQL migrations and relational modeling to support product operations cleanly.",
      "Added middleware for validation, CORS, and environment-aware production safeguards.",
      "Structured the app for straightforward local development and deployment.",
    ],
    tags: ["React", "Express.js", "PostgreSQL", "Node.js"],
    imageAlt: "Product dashboard with inventory cards and commerce controls",
    github: "https://github.com/Srinivaskoruprolu007/product_store_PERN",
    demoLabel: "Source code",
  },
  {
    id: "cvai",
    title: "CVAI",
    eyebrow: "AI workflow",
    impact: "Resume analysis experience with a simple, conversion-focused interface",
    description:
      "A lightweight resume analysis product with clean UX and fast AI-powered document feedback.",
    achievements: [
      "Scored 90+ on Lighthouse with a focused UI and minimal styling overhead.",
      "Integrated Puter.js APIs to process resumes and return useful analysis quickly.",
      "Delivered a mobile-first layout that stays clear and usable on smaller screens.",
      "Kept the codebase lean enough to ship quickly without sacrificing polish.",
    ],
    tags: ["React Router", "Puter.js", "Tailwind CSS"],
    image: CVAI,
    imageAlt: "Resume analysis application with upload flow and AI feedback",
    github: "https://github.com/Srinivaskoruprolu007/CVAI",
    demo: "https://cvai-phi.vercel.app/",
    demoLabel: "Live app",
  },
  {
    id: "tamm-portal",
    title: "TAMM Government Portal",
    eyebrow: "Enterprise project",
    impact: "Large-scale multilingual service platform used for public digital journeys",
    description:
      "A government services platform where I contributed to multilingual experiences and platform reliability.",
    achievements: [
      "Supported multilingual UI and API experiences across Arabic and English journeys.",
      "Reduced runtime issues by driving stronger TypeScript adoption in the codebase.",
      "Worked with monitoring and observability tools such as Dynatrace and Kibana.",
      "Contributed to CI/CD workflows and CMS-backed delivery for fast-moving releases.",
    ],
    tags: ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL", "Dynatrace"],
    image: TAMM,
    imageAlt:
      "TAMM Abu Dhabi Government Services portal with search and service navigation",
    demo: "https://www.tamm.abudhabi/",
    demoLabel: "Public site",
  },
];
