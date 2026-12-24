export type Skill = {
  name: string;
  group: "Languages" | "Frontend" | "Backend" | "Cloud & DevOps" | "Data & AI" | "Tools";
};

export const skills: Skill[] = [
  { name: "Java", group: "Languages" },
  { name: "Python", group: "Languages" },
  { name: "JavaScript", group: "Languages" },
  { name: "TypeScript", group: "Languages" },
  { name: "React", group: "Frontend" },
  { name: "Next.js", group: "Frontend" },
  { name: "Redux Toolkit", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "Express", group: "Backend" },
  { name: "Spring Boot", group: "Backend" },
  { name: "AWS", group: "Cloud & DevOps" },
  { name: "Docker", group: "Cloud & DevOps" },
  { name: "Git", group: "Cloud & DevOps" },
  { name: "GitHub", group: "Cloud & DevOps" },
  { name: "PostgreSQL", group: "Data & AI" },
  { name: "MongoDB", group: "Data & AI" },
  { name: "Redis", group: "Data & AI" },
  { name: "TensorFlow", group: "Data & AI" },
  { name: "VS Code", group: "Tools" },
  { name: "Postman", group: "Tools" },
  { name: "Linux", group: "Tools" },
  { name: "Windows", group: "Tools" },
  { name: "Jira", group: "Tools" },
  { name: "Slack", group: "Tools" },
];

export const skillGroups = [
  "Languages",
  "Frontend",
  "Backend",
  "Cloud & DevOps",
  "Data & AI",
  "Tools",
] as const;
