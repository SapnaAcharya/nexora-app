"use client";
import { useLayoutEffect, useRef } from "react";

const LINE = 0.9; // seconds spent on each line
const HOLD = 2.5; // seconds the whole paragraph stays lit before reading starts again
const FADE = 0.35;

const dim = { opacity: 0.12, translate: "0 6px" };
const lit = { opacity: 1, translate: "0 0" };

/** Lights up a paragraph line by line, left to right, over and over. */
export function ReadingText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  // Lines depend on the screen width, so they are measured in the browser, again after a resize.
  useLayoutEffect(() => {
    const paragraph = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let running: Animation[] = [];
    const play = () => {
      running.forEach((a) => a.cancel());
      const words = [...paragraph.querySelectorAll<HTMLElement>("[data-word]")];
      const tops = [...new Set(words.map((w) => w.offsetTop))];
      const total = tops.length * LINE + HOLD;
      running = tops.flatMap((top, line) => {
        const row = words.filter((w) => w.offsetTop === top);
        return row.map((w, i) => {
          const start = (line + i / row.length) * LINE;
          return w.animate(
            [{ ...dim, offset: 0 }, { ...dim, offset: start / total }, { ...lit, offset: (start + FADE) / total }, { ...lit, offset: (total - FADE) / total }, { ...dim, offset: 1 }],
            { duration: total * 1000, iterations: Infinity },
          );
        });
      });
    };
    let width = paragraph.clientWidth;
    play();
    const resized = new ResizeObserver(() => {
      if (paragraph.clientWidth === width) return;
      width = paragraph.clientWidth;
      play();
    });
    resized.observe(paragraph);
    return () => {
      resized.disconnect();
      running.forEach((a) => a.cancel());
    };
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i}><span data-word className="inline-block">{word}</span> </span>
      ))}
    </p>
  );
}
