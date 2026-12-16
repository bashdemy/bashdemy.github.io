import type { ReactElement } from "react";

export const SKILLS_DATA: Record<string, string[]> = {
  Frontend: [
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "JavaScript",
    "Vite",
    "Tailwind CSS",
    "Framer Motion",
  ],
  Backend: [
    "Java Spring Boot",
    "Node.js",
    "Go",
    "Python",
    "GraphQL",
    "REST APIs",
    "Microservices",
  ],
  "Cloud & Delivery": [
    "AWS",
    "GCP",
    "Cloudflare",
    "Docker",
    "GitHub Actions",
    "CI/CD",
  ],
  "Data & AI": [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Data Modelling",
    "LangChain",
    "AI / LLMs",
  ],
  "Product Engineering": [
    "Mobile Development",
    "Workflow Automation",
    "Platform Development",
    "SEO",
    "Performance Tuning",
  ],
  Other: ["Linux", "Bash"],
};

export const STRENGTHS_DATA: ReactElement[] = [
  <>
    Full-stack delivery from rough idea to shipped web, backend, and mobile
    features
  </>,
  <>
    Comfortable working through messy requirements and shipping practical
    solutions in fast-moving teams
  </>,
  <>
    Hands-on with cloud infrastructure, database design, and keeping production
    systems reliable
  </>,
  <>
    Active in Sydney’s women-in-tech community and keen on collaborative,
    low-ego teams
  </>,
];
