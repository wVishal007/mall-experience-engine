"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MALL_INFO } from "@/data/mall";
import { usePresentation } from "./PresentationContext";

export function EntryExperience() {
  const { state, startPresentation, exitToWebsite } = usePresentation();
  const hasStarted = useRef(false);

  useEffect(() => {
    if (state === "entry" && !hasStarted.current) {
      hasStarted.current = true;
      const timer = setTimeout(() => {
        startPresentation();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [state, startPresentation]);

  const handleSkip = () => {
    exitToWebsite();
  };

  if (state !== "entry") return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[200] bg-background-dark"
    >
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover scale-110"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=80"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-city-while-flying-4788-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-accent-gold/[0.03] via-transparent to-accent-gold/[0.03]" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-5xl w-full"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-accent-gold text-[10px] sm:text-xs tracking-[0.6em] uppercase mb-6 sm:mb-10"
          >
            {MALL_INFO.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-bold tracking-tight mb-6 sm:mb-10 leading-none"
          >
            <span className="bg-gradient-to-r from-accent-gold via-accent-gold-light to-accent-gold bg-clip-text text-transparent drop-shadow-[0_0_50px_rgba(212,175,55,0.4)]">
              {MALL_INFO.name}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/60 font-light">
              More Than a Mall.
            </p>
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-accent-gold font-medium mt-2 sm:mt-3">
              A Global Destination.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        onClick={handleSkip}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 px-6 sm:px-8 py-2.5 sm:py-3 bg-white/[0.05] backdrop-blur-md border border-white/15 text-white/50 hover:text-white hover:bg-white/[0.1] rounded-full transition-all text-xs sm:text-sm whitespace-nowrap"
      >
        Skip Intro
      </motion.button>
    </motion.div>
  );
}
