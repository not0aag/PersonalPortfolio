import { useMemo, useState } from "react";
import { getAllTech, projectCategories, projects } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { ProjectCard } from "../components/ProjectCard";

export function ProjectsPage() {
  useDocumentTitle("Projects");
  const [category, setCategory] = useState<(typeof projectCategories)[number]["id"]>("all");
  const [tech, setTech] = useState("all");
  const [query, setQuery] = useState("");
  const techOptions = useMemo(() => getAllTech(), []);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const categoryOk = category === "all" || project.category === category;
      const techOk = tech === "all" || project.tech.includes(tech);
      const textOk =
        needle.length === 0 ||
        project.title.toLowerCase().includes(needle) ||
        project.summary.toLowerCase().includes(needle) ||
        project.tech.some((item) => item.toLowerCase().includes(needle));
      return categoryOk && techOk && textOk;
    });
  }, [category, query, tech]);

  return (
    <div className="page">
      <p className="page-kicker">Projects</p>
      <h1>My recent works</h1>
      <p className="lede">
        Featured builds from the current portfolio, plus earlier work that was
        previously listed on this site. Filter by category or technology, or search
        by name.
      </p>

      <div className="filters">
        <div className="search-field">
          <label htmlFor="project-search">Search projects</label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, summary, or tech"
          />
        </div>

        <div>
          <p id="category-filter-label" className="muted">
            Category
          </p>
          <div className="filter-row" role="group" aria-labelledby="category-filter-label">
            {projectCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                className="chip"
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p id="tech-filter-label" className="muted">
            Technology
          </p>
          <div className="filter-row" role="group" aria-labelledby="tech-filter-label">
            <button
              type="button"
              className="chip"
              aria-pressed={tech === "all"}
              onClick={() => setTech("all")}
            >
              All tech
            </button>
            {techOptions.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                aria-pressed={tech === item}
                onClick={() => setTech(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="muted" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      {visible.length > 0 ? (
        <div className="project-grid">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          No projects match those filters. Try another category, technology, or search
          term.
        </div>
      )}
    </div>
  );
}
