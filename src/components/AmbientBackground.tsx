import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const DOTS = [
  { left: "8%", top: "18%", delay: "0s" },
  { left: "22%", top: "62%", delay: "2s" },
  { left: "41%", top: "28%", delay: "4s" },
  { left: "63%", top: "74%", delay: "1s" },
  { left: "78%", top: "22%", delay: "3s" },
  { left: "91%", top: "58%", delay: "5s" },
];

export function AmbientBackground() {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    return null;
  }

  return (
    <div className="ambient" aria-hidden="true">
      {DOTS.map((dot) => (
        <span
          key={`${dot.left}-${dot.top}`}
          style={{ left: dot.left, top: dot.top, animationDelay: dot.delay }}
        />
      ))}
    </div>
  );
}
