"use client";

import { useReducedMotion, motion } from "framer-motion";

const ITEMS = [
  "FINANCIAL REPORTING",
  "ERP SYSTEMS",
  "RECONCILIATION",
  "BUDGETING",
  "INTERNAL CONTROLS",
  "IFRS",
  "COST CONTROL",
];

export function ExpertiseMarquee() {
  const reduceMotion = useReducedMotion();
  const text = ITEMS.join("  ·  ");

  if (reduceMotion) {
    return (
      <p className="relative mt-16 truncate font-mono text-xs uppercase tracking-widest text-slate">
        {text}
      </p>
    );
  }

  return (
    <div className="relative mt-16 overflow-hidden" aria-hidden={false}>
      <motion.p
        className="whitespace-nowrap font-mono text-xs uppercase tracking-widest text-slate"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {text} &nbsp;·&nbsp; {text}
      </motion.p>
    </div>
  );
}
