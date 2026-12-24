import { site } from "../data/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ContactPage() {
  useDocumentTitle("Contact");

  return (
    <div className="page">
      <p className="page-kicker">Contact</p>
      <h1>Let&apos;s connect</h1>
      <p className="lede">
        Feel free to reach out by email, phone, LinkedIn, or GitHub. These details
        come from the resume and existing portfolio links.
      </p>

      <div className="contact-grid">
        <section className="contact-card" aria-labelledby="contact-details-heading">
          <h2 id="contact-details-heading">Contact details</h2>
          <ul className="contact-list">
            <li>
              Email: <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              Phone: <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li>
              LinkedIn:{" "}
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/alenaijugeorge
              </a>
            </li>
            <li>
              GitHub:{" "}
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                github.com/not0aag
              </a>
            </li>
            <li>Location: {site.location}</li>
          </ul>
          <div className="contact-actions" style={{ marginTop: "1.4rem" }}>
            <a className="btn btn-primary" href={`mailto:${site.email}`}>
              Email Alen
            </a>
            <a
              className="btn btn-secondary"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>

        <section className="contact-card" aria-labelledby="contact-note-heading">
          <h2 id="contact-note-heading">A short note</h2>
          <p>
            I am a Software Development and Network Engineering student at Sheridan
            College. I enjoy building full-stack products, shaping requirements, and
            shipping work that is fast, reliable, and useful.
          </p>
          <p className="muted">
            Prefer a mail client? Use the email button to open a message to{" "}
            {site.email}.
          </p>
        </section>
      </div>
    </div>
  );
}
