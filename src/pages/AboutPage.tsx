import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import aboutArt from "../assets/about.webp";
import portrait from "../assets/pfp.webp";
import resumePdf from "../assets/alen-george-resume.pdf";
import { site } from "../data/site";
import { skillGroups, skills } from "../data/skills";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useTheme } from "../hooks/theme-context";

const GitHubCalendar = lazy(() =>
  import("react-github-calendar").then((mod) => ({ default: mod.GitHubCalendar })),
);

export function AboutPage() {
  useDocumentTitle("About");
  const { theme } = useTheme();

  return (
    <div className="page">
      <p className="page-kicker">About</p>
      <h1>Know who I am</h1>
      <div className="grid-2">
        <div className="card">
          <div className="portrait-frame">
            <img
              src={portrait}
              alt="Portrait of Alen George smiling outdoors"
              width={320}
              height={320}
            />
          </div>
          <p>
            Hi, I am <strong>{site.name}</strong> from <strong>{site.location}</strong>.
            I am a Software Development and Network Engineering student at Sheridan
            College.
          </p>
          <p>
            Recent experience: <strong>Software Development Analyst Intern</strong> at
            Samskirta Bharati and <strong>Business Analyst Intern</strong> at OneMotion
            Technologies. I focus on building scalable web apps, shaping requirements,
            and delivering measurable impact.
          </p>
          <p>
            Core stack: React 18, Next.js 15, TypeScript, Node.js, Spring Boot 3, AWS
            (EC2, S3, RDS), Docker, PostgreSQL, MongoDB, and Redis. I care about clean
            UI, reliable backends, and quality through TDD and code reviews.
          </p>
          <ul className="activity-list">
            {site.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
          <blockquote className="quote">
            <p>“{site.quote}”</p>
            <footer>— Alen</footer>
          </blockquote>
          <div className="card-actions" style={{ marginTop: "1.2rem" }}>
            <a className="btn btn-primary" href={resumePdf} target="_blank" rel="noopener noreferrer">
              View resume
            </a>
            <Link className="btn btn-secondary" to="/contact">
              Contact me
            </Link>
          </div>
        </div>
        <div className="about-visual">
          <img
            src={aboutArt}
            alt="Illustration of a developer at a standing desk surrounded by code and design icons"
            width={900}
            height={620}
          />
        </div>
      </div>

      <section className="section" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Professional skillset</h2>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <section className="skill-group" key={group} aria-labelledby={`skill-${group}`}>
              <h3 id={`skill-${group}`}>{group}</h3>
              <ul className="skill-list">
                {skills
                  .filter((skill) => skill.group === group)
                  .map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="github-heading">
        <h2 id="github-heading">Days I code</h2>
        <p className="muted">
          GitHub contribution calendar for{" "}
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            {site.githubUsername}
          </a>
          .
        </p>
        <div className="calendar-wrap">
          <Suspense fallback={<p>Loading contribution calendar…</p>}>
            <GitHubCalendar
              username={site.githubUsername}
              colorScheme={theme}
              blockSize={14}
              blockMargin={4}
              fontSize={14}
            />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
