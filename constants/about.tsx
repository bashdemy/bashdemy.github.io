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
