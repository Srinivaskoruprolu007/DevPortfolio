import type { EducationItem, Profile } from "./types";

export const profile: Profile = {
  name: "Srinivas Koruprolu",
  monogram: "SK",
  role: "Full-Stack Developer",
  location: "Bengaluru, India",
  availability: "Open to full-time roles and contract builds",
  email: "srinivaskoruprolu5@gmail.com",
  summary:
    "I build responsive TypeScript products with a focus on clarity, performance, and maintainable code.",
  about:
    "With 3+ years in enterprise delivery, I have worked across React interfaces, Node.js services, PostgreSQL-backed systems, and release workflows. I enjoy turning product requirements into clean, reliable implementations.",
  githubUrl: "https://github.com/Srinivaskoruprolu007",
  linkedinUrl: "https://www.linkedin.com/in/srinivas-koruprolu/",
  resumeViewUrl:
    "https://drive.google.com/file/d/1kEaf8n7ritBl3SIr2CvRlgkgBSwFr4Ya/view?usp=sharing",
  resumeDownloadUrl:
    "https://drive.google.com/uc?export=download&id=1kEaf8n7ritBl3SIr2CvRlgkgBSwFr4Ya",
};

export const education: EducationItem[] = [
  {
    degree:
      "Bachelor of Technology in Electronics and Communication Engineering",
    school: "Avanti Institute of Engineering and Technology",
    year: "2019-2022",
    description:
      "Built a strong foundation in systems thinking, problem solving, and technical communication.",
  },
  {
    degree: "Contentstack Certified Professional",
    school: "Contentstack",
    year: "2025",
    description:
      "Validated hands-on experience with enterprise CMS implementation and content operations.",
  },
  {
    degree: "Git for Professionals",
    school: "Udemy",
    year: "2024",
    description:
      "Focused on collaborative Git workflows, history hygiene, and release-safe branching strategies.",
  },
];
