"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Section-entrance reveal used to wrap each homepage section. Server
// components can be passed as `children` here without becoming client
// components themselves — only this wrapper needs the browser APIs.
// Honors prefers-reduced-motion by rendering children with no animation at
// all (CLAUDE.md §12).
export function Reveal({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
