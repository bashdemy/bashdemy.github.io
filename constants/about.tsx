import type { ReactElement } from "react";

export const SKILLS_DATA: Record<string, string[]> = {
  Frontend: [
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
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
  "Cloud & Delivery": ["AWS", "GCP", "Docker", "GitHub Actions", "CI/CD"],
  Data: ["PostgreSQL", "MySQL", "MongoDB", "Data Modelling"],
  "Product Engineering": [
    "Mobile Development",
    "Workflow Automation",
    "Platform Development",
    "Performance Tuning",
  ],
  Other: ["Linux", "Bash", "Troubleshooting", "Technical Communication"],
};

export const STRENGTHS_DATA: ReactElement[] = [
  <>Full-stack delivery across web, backend, and mobile apps</>,
  <>
    Backend systems with <strong>Node.js</strong>, <strong>Spring Boot</strong>,{" "}
    <strong>Go</strong>, <strong>GraphQL</strong>, and REST APIs
  </>,
  <>
    Frontend and mobile work in <strong>React</strong>, <strong>Next.js</strong>
    , and <strong>React Native</strong>
  </>,
  <>
    Comfortable working through messy requirements and shipping practical
    solutions in fast-moving teams
  </>,
  <>
    Solid <strong>CI/CD</strong>, cloud infrastructure, database design, and
    production debugging habits
  </>,
  <>
    Active in Sydney’s women-in-tech community and keen on collaborative,
    low-ego teams
  </>,
];
