import dotnetIcon from "../Assets/tech-icons/dotnet.svg";
import fastapiIcon from "../Assets/tech-icons/fastapi.svg";
import flaskIcon from "../Assets/tech-icons/flask.svg";
import googlecloudIcon from "../Assets/tech-icons/googlecloud.svg";
import googledocsIcon from "../Assets/tech-icons/googledocs.svg";
import graphqlIcon from "../Assets/tech-icons/graphql.svg";
import html5Icon from "../Assets/tech-icons/html5.svg";
import javascriptIcon from "../Assets/tech-icons/javascript.svg";
import mysqlIcon from "../Assets/tech-icons/mysql.svg";
import nextdotjsIcon from "../Assets/tech-icons/nextdotjs.svg";
import nodedotjsIcon from "../Assets/tech-icons/nodedotjs.svg";
import pythonIcon from "../Assets/tech-icons/python.svg";
import reactIcon from "../Assets/tech-icons/react.svg";
import reactrouterIcon from "../Assets/tech-icons/reactrouter.svg";
import tailwindcssIcon from "../Assets/tech-icons/tailwindcss.svg";
import tensorflowIcon from "../Assets/tech-icons/tensorflow.svg";
import typescriptIcon from "../Assets/tech-icons/typescript.svg";
import type { SkillCategory, SkillsMap } from "./types";

export const techIcons = {
  dotnet: dotnetIcon,
  fastapi: fastapiIcon,
  flask: flaskIcon,
  googlecloud: googlecloudIcon,
  googledocs: googledocsIcon,
  graphql: graphqlIcon,
  html5: html5Icon,
  javascript: javascriptIcon,
  mysql: mysqlIcon,
  nextdotjs: nextdotjsIcon,
  nodedotjs: nodedotjsIcon,
  python: pythonIcon,
  react: reactIcon,
  reactrouter: reactrouterIcon,
  tailwindcss: tailwindcssIcon,
  tensorflow: tensorflowIcon,
  typescript: typescriptIcon,
} as const;

export const skills: SkillsMap = {
  frontend: [
    { name: "React 19", level: 95, icon: techIcons.react, core: true },
    { name: "Next.js", level: 90, icon: techIcons.nextdotjs, core: true, invertDark: true },
    { name: "TypeScript", level: 92, icon: techIcons.typescript, core: true },
    { name: "Tailwind CSS", level: 90, icon: techIcons.tailwindcss },
    { name: "shadcn/ui", level: 85 },
    { name: "AG Grid", level: 80 },
  ],
  backend: [
    { name: "Node.js", level: 88, icon: techIcons.nodedotjs, core: true },
    { name: "Express.js", level: 85 },
    { name: "REST APIs", level: 92 },
    { name: "Prisma", level: 80 },
    { name: "Next.js API Routes", level: 84, icon: techIcons.nextdotjs, invertDark: true },
  ],
  databases: [
    { name: "PostgreSQL", level: 86, core: true },
    { name: "MongoDB", level: 80 },
    { name: "Neon", level: 80 },
    { name: "Redis", level: 75 },
  ],
  tools: [
    { name: "Git", level: 90 },
    { name: "VS Code", level: 90 },
    { name: "Postman", level: 85 },
    { name: "Linux", level: 78 },
  ],
  devops: [
    { name: "GitHub Actions", level: 82 },
    { name: "Vercel", level: 88 },
    { name: "Netlify", level: 80 },
    { name: "Docker", level: 72 },
    { name: "Dynatrace", level: 74 },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    key: "frontend",
    index: "03.1",
    title: "Frontend Engineering",
    items: skills.frontend,
  },
  {
    key: "backend",
    index: "03.2",
    title: "Backend Engineering",
    items: skills.backend,
  },
  {
    key: "databases",
    index: "03.3",
    title: "Databases & Data",
    items: skills.databases,
  },
  {
    key: "tools",
    index: "03.4",
    title: "Developer Tools",
    items: skills.tools,
  },
  {
    key: "devops",
    index: "03.5",
    title: "Cloud & Infrastructure",
    items: skills.devops,
  },
];
