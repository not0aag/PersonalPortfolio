import { useEffect, useState } from "react";
import { site } from "../data/site";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function RoleRotator() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % site.roles.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduced]);

  const role = reduced ? site.roles.join(" · ") : site.roles[index];

  return (
    <p className="role-line" aria-live={reduced ? "off" : "polite"}>
      {role}
    </p>
  );
}
