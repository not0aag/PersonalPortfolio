import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { AmbientBackground } from "./components/AmbientBackground";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ScrollToTop } from "./components/ScrollToTop";
import { SkipLink } from "./components/SkipLink";
import { HomePage } from "./pages/HomePage";

const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((mod) => ({ default: mod.AboutPage })),
);
const ProjectsPage = lazy(() =>
  import("./pages/ProjectsPage").then((mod) => ({ default: mod.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import("./pages/ProjectDetailPage").then((mod) => ({
    default: mod.ProjectDetailPage,
  })),
);
const ExperiencePage = lazy(() =>
  import("./pages/ExperiencePage").then((mod) => ({ default: mod.ExperiencePage })),
);
const ResumePage = lazy(() =>
  import("./pages/ResumePage").then((mod) => ({ default: mod.ResumePage })),
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((mod) => ({ default: mod.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((mod) => ({ default: mod.NotFoundPage })),
);

function RouteFallback() {
  return (
    <div className="page">
      <p>Loading…</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <AmbientBackground />
      <SkipLink />
      <Navbar />
      <ScrollToTop />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/project" element={<ProjectsPage />} />
            <Route path="/project/:slug" element={<ProjectDetailPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
