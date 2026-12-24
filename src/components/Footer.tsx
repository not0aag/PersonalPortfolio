import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { site } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>Designed and developed by {site.name}</p>
        <p>Copyright © {year} AG</p>
        <div className="footer-social">
          <a
            href={site.githubRepos}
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
        </div>
      </div>
    </footer>
  );
}
