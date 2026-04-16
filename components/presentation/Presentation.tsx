"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Mail, Phone, ArrowRight } from "lucide-react";
import Image from "next/image";
import { usePres, DURATION } from "./PresCtx";
import { MALL_INFO, ATTRACTIONS, LUXURY_BRANDS } from "@/data/mall";

const SLIDES = ["hero", "stats", "retail", "luxury", "dining", "entertainment", "events"];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

const slideTransition = {
  type: "tween",
  ease: [0.4, 0, 0.2, 1],
  duration: 1,
};

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const itemXVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const scaleVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export function Presentation() {
  const { state, current, total, next, prev, exit } = usePres();
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const nextRef = useRef(next);
  const prevRef = useRef(prev);
  const exitRef = useRef(exit);

  useEffect(() => { nextRef.current = next; }, [next]);
  useEffect(() => { prevRef.current = prev; }, [prev]);
  useEffect(() => { exitRef.current = exit; }, [exit]);

  useEffect(() => {
    if (state !== "presenting") {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      setProgress(0);
      return;
    }

    setProgress(0);
    startTimeRef.current = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(100, (elapsed / DURATION) * 100);
      setProgress(pct);
    }, 50);

    timerRef.current = interval;

    const timeout = setTimeout(() => {
      setProgress(100);
      setDirection(1);
      if (current < total - 1) {
        nextRef.current();
      } else {
        setTimeout(() => exitRef.current(), 500);
      }
    }, DURATION);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      clearTimeout(timeout);
    };
  }, [state, current, total]);

  const handleNext = () => {
    if (current < total - 1) {
      setDirection(1);
      nextRef.current();
    } else {
      exitRef.current();
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setDirection(-1);
      prevRef.current();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        handleNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
      if (e.key === "Escape") {
        e.preventDefault();
        exitRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current]);

  if (state !== "presenting") return null;

  const isLast = current === total - 1;

  const renderSlide = () => {
    switch (SLIDES[current]) {
      case "hero": return <HeroS />;
      case "stats": return <StatsS />;
      case "retail": return <RetailS />;
      case "luxury": return <LuxuryS />;
      case "dining": return <DiningS />;
      case "entertainment": return <EntertainmentS />;
      case "events": return <EventsS />;
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[150] bg-[#0a0a0a] overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={slideTransition}
          className="absolute inset-0"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 p-5 sm:p-6 flex justify-between items-center">
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="text-white/30 text-[10px] sm:text-xs tracking-[0.25em] uppercase font-medium">{MALL_INFO.name}</span>
        </div>
        <button 
          onClick={exit} 
          className="px-5 sm:px-6 py-2 sm:py-2.5 bg-white/[0.03] border border-white/[0.08] rounded-full text-white/40 hover:text-white/70 text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 hover:bg-white/[0.06]"
        >
          Exit
        </button>
      </div>

      {/* Progress */}
      <div className="absolute top-0 left-0 right-0 z-50 h-[2px] bg-white/[0.03]">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-400 to-amber-500"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.15, ease: "linear" }}
        />
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-2.5 sm:gap-3">
        {SLIDES.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => {
              if (i > current) {
                setDirection(1);
                while (current < i) nextRef.current();
              } else if (i < current) {
                setDirection(-1);
                while (current > i) prevRef.current();
              }
            }}
            className="rounded-full bg-white/20 transition-colors duration-300"
            animate={{
              width: i === current ? "2rem" : "0.5rem",
              backgroundColor: i === current ? "#f59e0b" : "rgba(255,255,255,0.2)",
            }}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute bottom-8 right-8 z-50 text-white/20 text-xs sm:text-sm font-mono tracking-wider">
        {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>

      {/* Navigation */}
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-6 sm:px-10 lg:px-16 z-40 pointer-events-none">
        <motion.button
          onClick={handlePrev}
          disabled={current === 0}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="pointer-events-auto p-3 sm:p-4 rounded-full bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.08] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white/50" />
        </motion.button>
        <motion.button
          onClick={handleNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="pointer-events-auto p-3 sm:p-4 rounded-full bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.08] transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white/50" />
        </motion.button>
      </div>

      {/* Last slide CTA */}
      {isLast && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="absolute bottom-28 left-1/2 -translate-x-1/2 z-50 w-full px-6"
        >
          <button 
            onClick={exit}
            className="group w-full sm:w-auto mx-auto flex items-center justify-center gap-3 px-10 sm:px-14 py-4 sm:py-5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 text-black font-semibold sm:font-bold rounded-full shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300 text-sm sm:text-base"
          >
            Explore the Property
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </div>
  );
}

function HeroS() {
  return (
    <div className="relative w-full h-full">
      <video 
        className="absolute inset-0 w-full h-full object-cover" 
        autoPlay 
        muted 
        loop 
        playsInline
        poster="https://images.unsplash.com/photo-1546412414-e1885259563a?w=1920&q=80"
      >
        <source src="https://cdn.coverr.co/videos/coverr-dubai-mall-at-night-3429/1080p.mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/95" />

      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.p
          className="text-amber-400/90 text-[11px] sm:text-xs tracking-[0.7em] uppercase mb-8 sm:mb-12 font-medium"
          variants={itemVariants}
        >
          {MALL_INFO.location}
        </motion.p>
        <motion.h1
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] font-bold tracking-tight mb-8 sm:mb-12 leading-[0.9]"
          variants={itemVariants}
        >
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 bg-clip-text text-transparent">
            {MALL_INFO.name}
          </span>
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/40 font-light tracking-wide"
          variants={itemVariants}
        >
          Where Worlds Converge
        </motion.p>
      </motion.div>
    </div>
  );
}

function StatsS() {
  const stats = [
    { v: "105M+", l: "Annual Visitors" },
    { v: "502K m²", l: "Total Area" },
    { v: "1,200+", l: "Retail Stores" },
    { v: "#1", l: "Global Ranking" },
  ];
  return (
    <div className="relative w-full h-full flex items-center">
      <div className="absolute inset-0">
        <video 
          className="absolute inset-0 w-full h-full object-cover" 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80"
        >
          <source src="https://cdn.coverr.co/videos/coverr-aerial-view-of-dubai-skyline-1570/1080p.mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/92 to-[#0a0a0a]/88" />
      </div>
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-16"
      >
        <motion.p
          className="text-amber-400/80 text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-6 sm:mb-8 font-medium"
          variants={itemXVariants}
        >Overview</motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-10 sm:mb-14 tracking-tight"
          variants={itemVariants}
        >
          By The Numbers
        </motion.h2>
        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-16" variants={scaleVariants}>
          {stats.map((s) => (
            <div key={s.l} className="text-center sm:text-left">
              <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">{s.v}</p>
              <p className="text-white/50 text-xs sm:text-sm mt-2 sm:mt-3 tracking-wide">{s.l}</p>
            </div>
          ))}
        </motion.div>
        <motion.div
          className="mt-12 sm:mt-16 flex flex-wrap gap-10 sm:gap-14 lg:gap-20 justify-center lg:justify-start"
          variants={itemVariants}
        >
          {[{ v: "40%", l: "Tourists" }, { v: "35%", l: "Residents" }, { v: "25%", l: "Expatriates" }].map(x => (
            <div key={x.l} className="flex items-center gap-4 sm:gap-5">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{x.v}</span>
              <span className="text-white/35 text-sm sm:text-base tracking-wide">{x.l}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function RetailS() {
  const items = [
    { label: "Fashion & Apparel", value: "400+" },
    { label: "Electronics & Tech", value: "150+" },
    { label: "Sports & Lifestyle", value: "200+" },
    { label: "Home & Design", value: "150+" },
  ];
  return (
    <div className="relative w-full h-full flex items-center">
      <div className="absolute inset-0">
        <video 
          className="absolute inset-0 w-full h-full object-cover" 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
        >
          <source src="https://cdn.coverr.co/videos/coverr-people-walking-in-a-mall-5271/1080p.mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0a0a0a]/92 to-[#0a0a0a]/85" />
      </div>
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-16"
      >
        <motion.p
          className="text-amber-400/80 text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-6 sm:mb-8 font-medium"
          variants={itemXVariants}
        >Retail</motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 sm:mb-10 tracking-tight"
          variants={itemVariants}
        >1,200+ Premium Brands</motion.h2>
        <motion.p
          className="text-white/40 text-sm sm:text-base lg:text-lg mb-10 sm:mb-12 max-w-lg"
          variants={itemVariants}
        >A curated mix of international flagship stores and exclusive concepts.</motion.p>
        <motion.div className="space-y-1 sm:space-y-2" variants={itemVariants}>
          {items.map((item) => (
            <motion.div
              key={item.label}
              className="flex justify-between items-center py-3 sm:py-4 border-b border-white/[0.06]"
              whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.03)" }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-white/50 text-sm sm:text-base lg:text-lg">{item.label}</span>
              <span className="text-amber-400 font-medium text-sm sm:text-base lg:text-lg">{item.value}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function LuxuryS() {
  return (
    <div className="relative w-full h-full flex items-center bg-[#020202]">
      <div className="absolute inset-0">
        <video 
          className="absolute inset-0 w-full h-full object-cover" 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
        >
          <source src="https://cdn.coverr.co/videos/coverr-elegant-fashion-store-7689/1080p.mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202]/95 via-[#020202]/92 to-[#020202]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/[0.06] to-transparent" />
      </div>
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-16"
      >
        <motion.div
          className="flex items-center gap-4 sm:gap-5 mb-8 sm:mb-10"
          variants={itemXVariants}
        >
          <motion.div 
            className="w-12 sm:w-16 lg:w-24 h-[1px] bg-gradient-to-r from-amber-400 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          />
          <span className="text-amber-400/80 text-[10px] sm:text-xs tracking-[0.4em] uppercase font-medium">Luxury</span>
        </motion.div>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-8 sm:mb-10 tracking-tight"
          variants={itemVariants}
        >
          <span className="text-white block">The Pinnacle of</span>
          <span className="bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">Elegance</span>
        </motion.h2>
        <motion.p
          className="text-white/40 text-sm sm:text-base lg:text-xl mb-10 sm:mb-14 lg:mb-16 max-w-xl"
          variants={itemVariants}
        >Home to over 85 luxury brands, our dedicated luxury wing offers an exclusive shopping experience.</motion.p>
        <motion.div className="grid grid-cols-3 gap-8 sm:gap-10 lg:gap-14 mb-8 sm:mb-10 lg:mb-14" variants={scaleVariants}>
          {[{ v: "$2.5B+", l: "Luxury Retail Value" }, { v: "85+", l: "Luxury Brands" }, { v: "15K+", l: "VIP Members" }].map((x) => (
            <div key={x.l} className="text-center">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">{x.v}</p>
              <p className="text-white/30 text-xs sm:text-sm mt-2 tracking-wide">{x.l}</p>
            </div>
          ))}
        </motion.div>
        <motion.div
          className="flex flex-wrap gap-2 sm:gap-3"
          variants={itemVariants}
        >
          {LUXURY_BRANDS.slice(0, 8).map(b => (
            <span key={b.name} className="px-4 sm:px-5 py-2 sm:py-2.5 bg-white/[0.03] border border-white/[0.08] rounded-full text-white/40 text-xs sm:text-sm">{b.name}</span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function DiningS() {
  const items = [
    { name: "Fine Dining", count: "40+" },
    { name: "Casual Dining", count: "80+" },
    { name: "Fast Casual", count: "60+" },
    { name: "Cafes & Bars", count: "50+" },
  ];
  return (
    <div className="relative w-full h-full flex items-center">
      <div className="absolute inset-0">
        <video 
          className="absolute inset-0 w-full h-full object-cover" 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
        >
          <source src="https://cdn.coverr.co/videos/coverr-restaurant-chef-cooking-4783/1080p.mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/92 to-[#0a0a0a]/88" />
      </div>
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-16"
      >
        <motion.p
          className="text-amber-400/80 text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-6 sm:mb-8 font-medium"
          variants={itemXVariants}
        >Dining</motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-14 sm:mb-20 lg:mb-24 tracking-tight"
          variants={itemVariants}
        >
          World Flavors,<br /><span className="text-white/30">One Destination</span>
        </motion.h2>
        <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 lg:gap-6" variants={scaleVariants}>
          {items.map((item) => (
            <motion.div
              key={item.name}
              className="p-5 sm:p-7 lg:p-8 bg-white/[0.03] border border-white/[0.06] rounded-2xl sm:rounded-3xl"
              whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.06)" }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">{item.count}</p>
              <p className="text-white/50 font-medium mt-2 text-xs sm:text-sm lg:text-base tracking-wide">{item.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function EntertainmentS() {
  return (
    <div className="relative w-full h-full flex items-center">
      <div className="absolute inset-0">
        <video 
          className="absolute inset-0 w-full h-full object-cover" 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=1920&q=80"
        >
          <source src="https://cdn.coverr.co/videos/coverr-concert-crowd-cheering-1713/1080p.mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/88 to-[#0a0a0a]/75" />
      </div>
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-16"
      >
        <motion.p
          className="text-amber-400/80 text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-6 sm:mb-8 font-medium"
          variants={itemXVariants}
        >Entertainment</motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 tracking-tight"
          variants={itemVariants}
        >Beyond Shopping</motion.h2>
        <motion.p
          className="text-white/30 text-sm sm:text-lg lg:text-xl mb-10 sm:mb-14 lg:mb-18"
          variants={itemVariants}
        >World-class attractions that draw millions</motion.p>
        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6" variants={scaleVariants}>
          {ATTRACTIONS.map((attr) => (
            <motion.div
              key={attr.name}
              className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden"
              whileHover={{ scale: 1.03, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <Image src={attr.image} alt={attr.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-6">
                <h3 className="text-white font-semibold text-sm sm:text-base lg:text-lg mb-1">{attr.name}</h3>
                <p className="text-white/35 text-[11px] sm:text-xs lg:text-sm">{attr.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function EventsS() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute inset-0">
        <video 
          className="absolute inset-0 w-full h-full object-cover" 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80"
        >
          <source src="https://cdn.coverr.co/videos/coverr-stage-lights-at-a-concert-4787/1080p.mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/88 to-[#0a0a0a]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[700px] lg:w-[900px] h-[600px] sm:h-[700px] lg:h-[900px] bg-amber-500/[0.03] rounded-full blur-[180px] sm:blur-[200px] lg:blur-[250px]" />
      </div>
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center"
      >
        <motion.p
          className="text-amber-400/80 text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-6 sm:mb-8 lg:mb-10 font-medium"
          variants={itemVariants}
        >Events</motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 sm:mb-8 lg:mb-10 tracking-tight"
          variants={itemVariants}
        >
          Host Your<br /><span className="bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">Next Event</span>
        </motion.h2>
        <motion.p
          className="text-white/40 text-sm sm:text-base lg:text-xl mb-10 sm:mb-14 lg:mb-18 max-w-2xl mx-auto"
          variants={itemVariants}
        >From intimate gatherings to 10,000+ seat concerts. Our venues host the world's most memorable events.</motion.p>
        <motion.div className="grid grid-cols-2 gap-4 sm:gap-5 lg:gap-6 mb-10 sm:mb-14 lg:mb-18" variants={scaleVariants}>
          {[{ v: "10,000+", l: "Venue Capacity" }, { v: "Indoor & Outdoor", l: "Flexible Spaces" }].map((x) => (
            <motion.div
              key={x.l}
              className="p-5 sm:p-7 lg:p-9 bg-white/[0.03] border border-white/[0.06] rounded-2xl sm:rounded-3xl"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">{x.v}</p>
              <p className="text-white/30 text-xs sm:text-sm mt-2 tracking-wide">{x.l}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
          variants={itemVariants}
        >
          <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 sm:px-10 lg:px-12 py-3.5 sm:py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 text-black font-semibold sm:font-bold rounded-full text-sm sm:text-base shadow-lg shadow-amber-500/20">
            <Mail className="w-5 h-5" /> Book a Venue
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 sm:px-10 lg:px-12 py-3.5 sm:py-4 bg-white/[0.04] border border-white/[0.1] text-white rounded-full text-sm sm:text-base">
            <Phone className="w-5 h-5" /> Contact Sales
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
