import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineEnvelope } from "react-icons/hi2";
import homeMain from "../assets/home-main.svg";
import resumePdf from "../assets/alen-george-resume.pdf";
import { projects } from "../data/projects";
import { site } from "../data/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { ProjectCard } from "../components/ProjectCard";
import { RoleRotator } from "../components/RoleRotator";

export function HomePage() {
  useDocumentTitle();
  const featured = projects.filter((project) => project.featured);

  return (
    <div className="page">
      <section className="hero" aria-labelledby="home-heading">
        <div className="hero-copy">
          <p className="eyebrow">Hi there, I am based in {site.location}</p>
          <h1 id="home-heading">
            I am <span>{site.name}</span>
          </h1>
          <RoleRotator />
          <p className="lede">
            I build modern, scalable applications across the stack using JavaScript
            and TypeScript with React and Next.js, and backend services in Node.js
            and Spring Boot.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/project">
              View projects
            </Link>
            <a className="btn btn-secondary" href={resumePdf} download>
              Download resume
            </a>
            <Link className="btn btn-secondary" to="/contact">
              Contact
            </Link>
          </div>
          <div className="social-row">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Alen George on GitHub"
            >
              <FaGithub aria-hidden="true" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Alen George on LinkedIn"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email Alen George">
              <HiOutlineEnvelope aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src={homeMain}
            alt="Illustration of a developer working at a desk with a laptop"
            width={640}
            height={480}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="intro-heading">
        <h2 id="intro-heading">Let me introduce myself</h2>
        <p className="lede">
          I work with cloud and DevOps tooling like AWS (EC2, S3, RDS), Docker,
          microservices, and CI/CD pipelines, and I care about code quality via TDD
          and reviews. On the data and AI side, I use TensorFlow and machine
          learning with PostgreSQL, MongoDB, and Redis to power analytics and
          real-time apps.
        </p>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <p className="page-kicker">Selected work</p>
        <h2 id="featured-heading">Featured projects</h2>
        <div className="featured-stack">
          {featured.map((project) => (
            <article className="featured-item" key={project.slug}>
              <div className="featured-media">
                <img
                  src={project.img}
                  alt={project.imgAlt}
                  width={800}
                  height={500}
                  loading="lazy"
                />
              </div>
              <div className="featured-copy">
                <h3>{project.title}</h3>
                <p className="muted">{project.summary}</p>
                <div className="tag-row">
                  {project.tech.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="card-actions" style={{ marginTop: "1.2rem" }}>
                  <Link className="btn btn-primary" to={`/project/${project.slug}`}>
                    View details
                  </Link>
                  <a
                    className="btn btn-secondary"
                    href={project.ghLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="more-heading">
        <h2 id="more-heading">Earlier work</h2>
        <div className="project-grid">
          {projects
            .filter((project) => !project.featured)
            .slice(0, 3)
            .map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
      </section>
    </div>
  );
}
