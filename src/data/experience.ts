export type TimelineItem = {
  id: string;
  kind: "experience" | "education";
  title: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
};

export const experience: TimelineItem[] = [
  {
    id: "samskirta-bharati",
    kind: "experience",
    title: "Software Development Analyst Intern",
    organization: "Samskirta Bharati",
    location: "Mississauga, ON",
    start: "April 2025",
    end: "August 2025",
    summary:
      "Supported business requirements analysis and technical specification development for software projects, and built scalable web applications.",
    highlights: [
      "Supported business requirements analysis and technical specification development for $1.2M+ software development projects.",
      "Developed scalable web applications serving 5,000+ daily users with modern technologies.",
      "Built responsive React.js interfaces with TypeScript, improving user engagement by 35%.",
      "Designed RESTful APIs using Node.js and Express.js, handling 100,000+ API calls monthly.",
      "Implemented optimized PostgreSQL schemas with advanced indexing, achieving 40% faster query performance.",
      "Maintained 98% code coverage through comprehensive testing and peer code reviews.",
      "Enhanced application performance, resulting in a 25% reduction in page load times.",
    ],
  },
  {
    id: "onemotion",
    kind: "experience",
    title: "Business Analyst Intern",
    organization: "OneMotion Technologies Inc.",
    location: "Burlington, ON",
    start: "September 2024",
    end: "December 2024",
    summary:
      "Gathered stakeholder requirements, improved delivery workflows, and reported software initiative outcomes to leadership.",
    highlights: [
      "Gathered and documented business requirements from stakeholders, translating them into 15+ technical specifications for development teams.",
      "Analyzed existing workflows and recommended improvements, resulting in a 35% increase in development efficiency.",
      "Conducted 50+ stakeholder interviews and requirements sessions, ensuring 98% client satisfaction with deliverables.",
      "Performed cost-benefit analysis and ROI calculations for software initiatives, supporting executive decision-making.",
      "Developed acceptance criteria and testing protocols, achieving a 95% defect-free deployment rate.",
      "Created comprehensive business intelligence reports and dashboards for C-level executives.",
    ],
  },
];

export const education: TimelineItem[] = [
  {
    id: "sheridan",
    kind: "education",
    title: "Software Development and Network Engineering",
    organization: "Sheridan College",
    location: "Oakville, Ontario",
    start: "May 2023",
    end: "September 2026",
    summary: "Diploma studies focused on software development and network engineering.",
    highlights: ["CGPA: 3.73"],
  },
];
