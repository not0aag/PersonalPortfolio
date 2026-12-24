import { education, experience } from "../data/experience";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ExperiencePage() {
  useDocumentTitle("Experience");

  return (
    <div className="page">
      <p className="page-kicker">Background</p>
      <h1>Experience and education</h1>
      <p className="lede">
        Internships and studies from Alen George&apos;s resume, including roles at
        Samskirta Bharati and OneMotion Technologies and studies at Sheridan College.
      </p>

      <section className="section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Work experience</h2>
        <ol className="timeline">
          {experience.map((item) => (
            <li className="timeline-card" key={item.id}>
              <header>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.organization} · {item.location}
                  </p>
                </div>
                <p className="timeline-meta">
                  {item.start} – {item.end}
                </p>
              </header>
              <p className="muted">{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <ol className="timeline">
          {education.map((item) => (
            <li className="timeline-card" key={item.id}>
              <header>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.organization} · {item.location}
                  </p>
                </div>
                <p className="timeline-meta">
                  {item.start} – {item.end}
                </p>
              </header>
              <p className="muted">{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
