"use client";

import { MotionConfig } from "framer-motion";

// Turns movement off for visitors whose device asks for less motion.
export default function Motion({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
