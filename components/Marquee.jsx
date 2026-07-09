"use client";

import { motion } from "framer-motion";

const WORDS = [
  "ENGINEERED FOR THE STREET",
  "MOVEMENT REDEFINED",
  "VOLTFOAM CUSHIONING",
  "BUILT TO PERFORM",
];

export default function Marquee() {
  // Two identical halves scrolling -50% gives a seamless infinite loop.
  const strip = [...WORDS, ...WORDS];
  return (
    <div className="relative overflow-hidden border-y border-border/60 bg-volt/[0.03] py-5">
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {strip.map((w, i) => (
          <span key={i} className="flex items-center gap-8 text-2xl font-extrabold tracking-tight text-foreground/80 md:text-3xl">
            {w}
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-volt" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
