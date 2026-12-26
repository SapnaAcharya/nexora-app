import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (change: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
};

// True when the visitor asks for reduced motion. The server, and the first render in the
// browser, both say false, so the two always match.
export const useStill = () => useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
