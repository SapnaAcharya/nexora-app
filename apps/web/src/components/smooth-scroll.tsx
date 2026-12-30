"use client";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/** Eases the mouse wheel and in-page links on the public pages. Visitors who reduce motion get normal scrolling. */
export function SmoothScroll() {
  return <ReactLenis root options={{ lerp: 0.1, anchors: true, respectReducedMotion: true }} />;
}
