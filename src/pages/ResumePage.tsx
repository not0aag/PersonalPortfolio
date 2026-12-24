import { useEffect, useState } from "react";
import resumePdf from "../assets/alen-george-resume.pdf";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ResumePage() {
  useDocumentTitle("Resume");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onResize = () => {
      // Keep the iframe layout in sync with viewport changes.
      document.documentElement.style.setProperty(
        "--resume-height",
        `${Math.max(window.innerHeight * 0.75, 480)}px`,
      );
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="page">
      <p className="page-kicker">Resume</p>
      <h1>Curriculum vitae</h1>
      <p className="lede">
        Preview or download the resume PDF. If the embedded preview does not load,
        use the fallback link.
      </p>
      <div className="hero-actions" style={{ marginBottom: "1.5rem" }}>
        <a className="btn btn-primary" href={resumePdf} download>
          Download CV
        </a>
        <a
          className="btn btn-secondary"
          href={resumePdf}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open PDF in a new tab
        </a>
      </div>
      {failed ? (
        <p>
          The PDF preview could not be displayed.{" "}
          <a href={resumePdf} target="_blank" rel="noopener noreferrer">
            Open Alen George&apos;s resume
          </a>
          .
        </p>
      ) : (
        <iframe
          className="resume-frame"
          title="Alen George resume PDF preview"
          src={resumePdf}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
