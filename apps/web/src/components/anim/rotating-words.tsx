"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useStill } from "@/components/ds/use-still";

/**
 * Shows one phrase at a time, sliding up. Every phrase is laid out invisibly in the same
 * grid cell, so the space never changes size and nothing below it moves.
 * The animated text is hidden from screen readers; give them the list separately.
 */
export function RotatingWords({ words, seconds = 3, className = "" }: { words: string[]; seconds?: number; className?: string }) {
  const [index, setIndex] = useState(0);
  const still = useStill();

  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), seconds * 1000);
    return () => clearInterval(timer);
  }, [still, seconds, words.length]);

  return (
    <span className="mt-2 grid overflow-hidden pb-1 text-2xl sm:text-3xl" aria-hidden="true">
      {words.map((word) => <span key={word} className="invisible col-start-1 row-start-1">{word}</span>)}
      <AnimatePresence initial={false}>
        <motion.span key={index} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className={`col-start-1 row-start-1 ${className}`}>
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
