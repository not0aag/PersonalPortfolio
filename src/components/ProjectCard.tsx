import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";
import type { Project } from "../data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <img
        src={project.img}
        alt={project.imgAlt}
        width={800}
        height={500}
        loading="lazy"
      />
      <div className="project-card-body">
        <p className="page-kicker">
          {project.featured ? "Featured project" : "Earlier work"}
        </p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tag-row">
          {project.tech.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>
        <div className="card-actions">
          <Link className="btn btn-primary" to={`/project/${project.slug}`}>
            View details
          </Link>
          <a
            className="btn btn-secondary"
            href={project.ghLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
          >
            <FaGithub aria-hidden="true" />
            GitHub
          </a>
          {project.demoLink ? (
            <a
              className="btn btn-secondary"
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
            >
              <HiArrowTopRightOnSquare aria-hidden="true" />
              Demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
