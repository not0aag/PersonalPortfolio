import { Link, useParams } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { getProjectBySlug } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;
  useDocumentTitle(project?.title ?? "Project not found");

  if (!project) {
    return (
      <div className="page not-found">
        <h1>Project not found</h1>
        <p className="lede">That project is not in the portfolio list.</p>
        <Link className="btn btn-primary" to="/project">
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <p className="page-kicker">
        {project.featured ? "Featured project" : "Earlier work"}
      </p>
      <h1>{project.title}</h1>
      <div className="detail-hero">
        <img
          src={project.img}
          alt={project.imgAlt}
          width={960}
          height={600}
        />
        <div>
          <p className="lede">{project.description}</p>
          <div className="tag-row">
            {project.tech.map((tech) => (
              <span className="tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
          <div className="card-actions" style={{ marginTop: "1.2rem" }}>
            <a
              className="btn btn-primary"
              href={project.ghLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden="true" />
              View on GitHub
            </a>
            {project.demoLink ? (
              <a
                className="btn btn-secondary"
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live demo
              </a>
            ) : null}
            <Link className="btn btn-secondary" to="/project">
              All projects
            </Link>
          </div>
        </div>
      </div>

      <section className="section" aria-labelledby="highlights-heading">
        <h2 id="highlights-heading">Highlights</h2>
        <ul>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
