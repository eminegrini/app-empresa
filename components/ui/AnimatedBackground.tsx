"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AnimatedBackground() {
  const reduced = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(59,130,246,.11),transparent_34%,rgba(57,230,193,.09)_66%,rgba(244,184,96,.06))]" />
      <div className="absolute inset-0 bg-radial-grid bg-[length:28px_28px] opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <motion.div
        className="absolute right-[8%] top-[14%] h-72 w-72 rounded-full border border-mint/20"
        animate={reduced ? undefined : { y: [0, 18, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
