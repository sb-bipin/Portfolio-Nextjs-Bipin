"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&/";

export function ScrambleText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const timer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  const scramble = useCallback(() => {
    if (reduceMotion) return;
    if (timer.current !== null) window.clearInterval(timer.current);

    let frame = 0;
    timer.current = window.setInterval(() => {
      frame += 1;
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < frame / 2) return char;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join(""),
      );

      if (frame > text.length * 2 + 2) {
        if (timer.current !== null) window.clearInterval(timer.current);
        timer.current = null;
        setDisplay(text);
      }
    }, 28);
  }, [reduceMotion, text]);

  useEffect(() => {
    scramble();
    return () => {
      if (timer.current !== null) window.clearInterval(timer.current);
    };
  }, [scramble]);

  return (
    <span
      className={cn("inline-block", className)}
      aria-label={text}
      onMouseEnter={scramble}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
