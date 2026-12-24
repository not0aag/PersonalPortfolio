import stockAi from "../assets/projects/stock-ai.webp";
import financeAi from "../assets/projects/finance-ai.webp";
import movieDatabase from "../assets/projects/movie-database.webp";
import snakeGame from "../assets/projects/snake-game.webp";
import sansFlappy from "../assets/projects/sans-flappy.webp";
import verbOrNoun from "../assets/projects/verb-or-noun.webp";

export type ProjectCategory = "featured" | "earlier";

export type Project = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: ProjectCategory;
  img: string;
  imgAlt: string;
  ghLink: string;
  demoLink: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    title: "Enterprise Stock Portfolio Analytics Engine",
    slug: "stock-portfolio-analytics",
    summary:
      "Portfolio analytics platform with real-time market data, JWT authentication, and interactive performance tracking.",
    description:
      "Production-grade portfolio analytics platform with real-time market data, sub-200ms API responses, secure JWT auth (bcrypt), SQL injection prevention, and automated schema provisioning. Features advanced performance tracking, gain/loss, historical trends, and interactive visualizations across multiple securities.",
    highlights: [
      "Architected a high-performance financial data processing engine with real-time market integration, handling concurrent portfolio calculations across multiple securities with sub-200ms API response times.",
      "Engineered production-grade security infrastructure featuring encrypted JWT authentication, SQL injection prevention, bcrypt password hashing, and automated database schema provisioning with zero-downtime deployments.",
      "Developed a portfolio analytics system with performance tracking, gain/loss calculations, historical trend analysis, and interactive data visualizations.",
    ],
    tech: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Redux Toolkit",
      "Yahoo Finance API",
      "JWT",
    ],
    category: "featured",
    img: stockAi,
    imgAlt:
      "Illustration for the Enterprise Stock Portfolio Analytics Engine showing a lock, line chart, and bar charts",
    ghLink: "https://github.com/not0aag/StockAnalysis",
    demoLink: "",
    featured: true,
  },
  {
    title: "AI-Powered Financial Intelligence Platform",
    slug: "ai-financial-intelligence",
    summary:
      "Next.js and TypeScript app that uses OpenAI for spending analysis, budget optimization, and forecasting.",
    description:
      "Next.js 15 + React 18 + TypeScript app that integrates OpenAI (GPT-4) for intelligent spending analysis, personalized budget optimization, and ML-driven predictive forecasting. Includes real-time dashboards, interactive trend analysis, category-based breakdowns, and polished UI with Framer Motion.",
    highlights: [
      "Integrated OpenAI GPT-4 for intelligent spending analysis, personalized budget optimization, and predictive financial forecasting with machine learning-driven insights.",
      "Built real-time financial dashboards with interactive trend analysis, category-based spending breakdowns, and chart implementations for complex financial data.",
      "Implemented a Next.js 15 App Router frontend with TypeScript strict mode, server-side rendering, and modular component design.",
    ],
    tech: ["Next.js 15", "React 18", "TypeScript", "OpenAI", "Framer Motion"],
    category: "featured",
    img: financeAi,
    imgAlt:
      "Illustration for the AI-Powered Financial Intelligence Platform showing charts and an AI icon",
    ghLink: "https://github.com/not0aag/AIFinanceAnalysis",
    demoLink: "",
    featured: true,
  },
  {
    title: "Movie Database with OMDB",
    slug: "movie-database-omdb",
    summary:
      "Earlier web app for searching and exploring movie details with the OMDB API.",
    description:
      "A web application that allows users to search and explore movie details using the OMDB API, built with Spring Boot and Angular. The project screenshot also shows TMDb API search, a movie list, and delete controls.",
    highlights: [
      "Search movie information through the OMDB API.",
      "Built with Spring Boot and Angular.",
      "Includes list and delete flows shown in the project screenshot.",
    ],
    tech: ["Spring Boot", "Angular", "OMDB API"],
    category: "earlier",
    img: movieDatabase,
    imgAlt:
      "Screenshot of the Movie Database app with search, movie list, and delete movie forms",
    ghLink: "https://github.com/not0aag/MovieDatabasewithOMDB",
    demoLink: "",
    featured: false,
  },
  {
    title: "Snake Game",
    slug: "snake-game",
    summary: "Earlier classic Snake game developed using Java.",
    description:
      "A classic Snake Game developed using Java. The game involves controlling a snake to eat food and grow while avoiding obstacles.",
    highlights: [
      "Classic snake movement, food collection, and growth.",
      "Players avoid obstacles while the snake grows.",
    ],
    tech: ["Java"],
    category: "earlier",
    img: snakeGame,
    imgAlt: "Pixel-art Snake game board with a green snake and red food square",
    ghLink: "https://github.com/not0aag/SnakeGame",
    demoLink: "",
    featured: false,
  },
  {
    title: "Sanskrit Flappy Bird",
    slug: "sanskrit-flappy-bird",
    summary:
      "Earlier language-learning twist on Flappy Bird, built with JavaScript and API integration.",
    description:
      "A unique twist on the classic Flappy Bird game, a language learning game used for learning Sanskrit built from the ground up using JavaScript and API integration.",
    highlights: [
      "Language-learning take on the classic Flappy Bird game.",
      "Built from the ground up with JavaScript and API integration.",
    ],
    tech: ["JavaScript", "API integration"],
    category: "earlier",
    img: sansFlappy,
    imgAlt:
      "Cover art for Sanskrit Flappy Bird showing a pixel bird flying between colorful pillars",
    ghLink: "https://github.com/not0aag/SansFlappy",
    demoLink: "",
    featured: false,
  },
  {
    title: "Verb or Noun",
    slug: "verb-or-noun",
    summary:
      "Earlier interactive React app exploring language and vocabulary.",
    description:
      "An interactive web application created using React exploring language and vocabulary. Showcases innovative web development techniques and user interaction design.",
    highlights: [
      "Interactive language and vocabulary practice.",
      "Built with React, with a focus on user interaction design.",
    ],
    tech: ["React"],
    category: "earlier",
    img: verbOrNoun,
    imgAlt:
      "Cover art for Verb or Noun, a language learning game with books, letters, and a fountain pen",
    ghLink: "https://github.com/not0aag/VerbOrNounSans",
    demoLink: "",
    featured: false,
  },
];

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured" },
  { id: "earlier", label: "Earlier work" },
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllTech(): string[] {
  return [...new Set(projects.flatMap((project) => project.tech))].sort((a, b) =>
    a.localeCompare(b),
  );
}
