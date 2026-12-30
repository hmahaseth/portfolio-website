"use client";
import React from "react";
import { motion } from "framer-motion";

const TabButton = ({ active, selectTab, children }) => (
  <button
    type="button"
    onClick={selectTab}
    aria-pressed={active}
    className="group relative min-w-0 select-none rounded-lg px-1 py-2.5 text-[11px] font-semibold uppercase tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:px-4 sm:text-sm"
  >
    <span className={`relative z-10 transition-colors ${active ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"}`}>
      {children}
    </span>
    {active && (
      <motion.span
        layoutId="activeTabSlider"
        className="absolute inset-0 rounded-lg border border-white/15 bg-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.4)]"
        transition={{ type: "spring", stiffness: 140, damping: 18, mass: 0.8 }}
      />
    )}
  </button>
);

export default TabButton;