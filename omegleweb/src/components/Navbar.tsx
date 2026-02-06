"use client";

import { Sparkle } from "lucide-react";
import { motion } from "motion/react";

function Navbar({ show }: { show: Boolean }) {
  if (!show) {
    return null;
  }
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-30 bg-black/50 backdrop-blur border-b border-white/10 "
    >
      <div className="max-w-7xl mx-auto px-16 py-4 flex items-center gap-3">
        <span>
          <Sparkle size={18} color="white" />
        </span>
        <span className="text-lg font-semibold tracking-tight text-white">
          Icognito
        </span>
      </div>{" "}
    </motion.div>
  );
}

export default Navbar;
