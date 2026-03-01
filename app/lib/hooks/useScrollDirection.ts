import { useEffect, useState } from "react";

export function useScrollDirection(scrolledThreshold = 20, hideThreshold = 80) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > scrolledThreshold);
      setHidden(currentY > lastY && currentY > hideThreshold);
      lastY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrolledThreshold, hideThreshold]);

  return { scrolled, hidden };
}
