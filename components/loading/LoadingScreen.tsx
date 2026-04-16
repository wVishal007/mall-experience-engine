"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { MALL_INFO } from "@/data/mall";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 12 + 4;
      });
    }, 80);

    const timer = setTimeout(() => {
      setIsComplete(true);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (isComplete) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-background-dark flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
          <span className="text-gradient">{MALL_INFO.name.split(" ")[0]}</span>{" "}
          <span className="text-white">{MALL_INFO.name.split(" ")[1]}</span>
        </h1>
        <p className="text-text-secondary text-xs tracking-widest uppercase">
          {MALL_INFO.tagline}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-14 w-56"
      >
        <div className="h-[2px] bg-white/[0.08] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent-gold"
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <p className="text-text-muted text-[10px] mt-2 text-center">
          {Math.round(Math.min(progress, 100))}%
        </p>
      </motion.div>
    </motion.div>
  );
}
