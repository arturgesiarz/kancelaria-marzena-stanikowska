import { useEffect, useState } from "react";

const breakpoints = { md: 768, lg: 1024 };

export function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState<"sm" | "md" | "lg">("lg");

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= breakpoints.lg) setBreakpoint("lg");
      else if (window.innerWidth >= breakpoints.md) setBreakpoint("md");
      else setBreakpoint("sm");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return breakpoint;
}
