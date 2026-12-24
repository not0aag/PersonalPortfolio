import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Page not found");

  return (
    <div className="page not-found">
      <p className="page-kicker">404</p>
      <h1>Page not found</h1>
      <p className="lede">
        The page you requested is not part of this portfolio. Head back home or
        browse the project list.
      </p>
      <div className="hero-actions" style={{ justifyContent: "center" }}>
        <Link className="btn btn-primary" to="/">
          Go home
        </Link>
        <Link className="btn btn-secondary" to="/project">
          View projects
        </Link>
      </div>
    </div>
  );
}
