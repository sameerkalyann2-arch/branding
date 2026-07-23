"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 12 + 3;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => setDone(true), 400);
      }
      setCount(Math.floor(current));
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] bg-[var(--bg)] flex items-end"
        >
          <div className="container-editorial pb-16 w-full">
            <div className="flex items-end justify-between mb-6">
              <span className="type-micro text-[var(--fg-dim)] tracking-[0.18em]">
                THEMA
              </span>
              <span className="type-hero text-[var(--fg)] leading-none tabular-nums">
                {String(count).padStart(3, "0")}
              </span>
            </div>
            <div className="h-px w-full bg-[rgba(246,242,236,0.06)] overflow-hidden">
              <motion.div
                className="h-full bg-[var(--fg)]"
                animate={{ width: `${count}%` }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
