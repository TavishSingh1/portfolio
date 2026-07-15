import { useEffect, useState } from "react";

export function useScrollY(threshold = 0) {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => setPassed(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return passed;
}
