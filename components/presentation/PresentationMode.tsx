"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Mail, Phone, ArrowRight } from "lucide-react";
import Image from "next/image";
import { usePresentation } from "./PresentationContext";
import { MALL_INFO, ATTRACTIONS, LUXURY_BRANDS, RETAIL_BRANDS } from "@/data/mall";

const SLIDES = [
  { id: "hero", type: "hero" },
  { id: "overview", type: "stats" },
  { id: "retail", type: "retail" },
  { id: "luxury", type: "luxury" },
  { id: "dining", type: "dining" },
  { id: "entertainment", type: "entertainment" },
  { id: "events", type: "events-cta" },
];

const SLIDE_DURATION = 5000;

const fadeVariants = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function PresentationMode() {
  const { state, currentSlide, totalSlides, nextSlide, prevSlide, exitToWebsite } = usePresentation();
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isLastSlide = currentSlide >= totalSlides - 1;

  useEffect(() => {
    if (state !== "presenting") {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    progressRef.current = 0;
    setProgress(0);

    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timerRef.current) clearTimeout(timerRef.current);

    intervalRef.current = setInterval(() => {
      progressRef.current += 50;
      const newProgress = Math.min(100, (progressRef.current / SLIDE_DURATION) * 100);
      setProgress(newProgress);
    }, 50);

    timerRef.current = setTimeout(() => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      if (currentSlide >= totalSlides - 1) {
        exitToWebsite();
      } else {
        nextSlide();
      }
    }, SLIDE_DURATION);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state, currentSlide, totalSlides, nextSlide, exitToWebsite]);

  const handleNext = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setProgress(0);
    progressRef.current = 0;
    if (!isLastSlide) nextSlide();
  };

  const handlePrev = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setProgress(0);
    progressRef.current = 0;
    if (currentSlide > 0) prevSlide();
  };

  if (state !== "presenting") return null;

  const slide = SLIDES[currentSlide];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[150] bg-background-dark overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          variants={fadeVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <SlideRenderer slide={slide} />
        </motion.div>
      </AnimatePresence>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 sm:p-6 lg:p-8 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-4">
          <p className="text-white/40 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase font-medium">
            {MALL_INFO.name}
          </p>
          <div className="w-px h-3 sm:h-4 bg-white/20 hidden sm:block" />
          <p className="text-white/25 text-[10px] sm:text-xs hidden sm:block">Sales Platform</p>
        </div>
        <button
          onClick={exitToWebsite}
          className="px-4 sm:px-6 py-1.5 sm:py-2 bg-white/[0.05] backdrop-blur-md border border-white/10 text-white/40 hover:text-white hover:bg-white/[0.1] rounded-full transition-all text-xs sm:text-sm"
        >
          Exit
        </button>
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 z-50 h-[2px] sm:h-[3px] bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-accent-gold to-accent-gold-light"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.05, ease: "linear" }}
        />
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 sm:gap-3">
        {SLIDES.map((_, index) => (
          <div
            key={index}
            className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-6 sm:w-10 bg-accent-gold"
                : index < currentSlide
                ? "w-2 sm:w-4 bg-white/30"
                : "w-2 sm:w-4 bg-white/10"
            }`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-8 z-50">
        <p className="text-white/25 text-xs sm:text-sm font-mono">
          {String(currentSlide + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
        </p>
      </div>

      {/* Navigation */}
      {!isLastSlide && (
        <>
          <button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className="absolute left-2 sm:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-50 p-2 sm:p-3 lg:p-4 rounded-full bg-white/[0.03] backdrop-blur-md hover:bg-white/[0.08] border border-white/10 disabled:opacity-20 transition-all"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white/70" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-50 p-2 sm:p-3 lg:p-4 rounded-full bg-white/[0.03] backdrop-blur-md hover:bg-white/[0.08] border border-white/10 transition-all"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white/70" />
          </button>
        </>
      )}

      {/* Last Slide CTA */}
      <AnimatePresence>
        {isLastSlide && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-50 w-full px-4 sm:px-0"
          >
            <button
              onClick={exitToWebsite}
              className="group w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 lg:py-5 bg-gradient-to-r from-accent-gold to-accent-gold-light text-black font-bold rounded-full flex items-center justify-center gap-2 sm:gap-3 hover:shadow-xl transition-all text-sm sm:text-base lg:text-lg"
            >
              Explore the Property
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SlideRenderer({ slide }: { slide: (typeof SLIDES)[0] }) {
  switch (slide.type) {
    case "hero": return <HeroSlide />;
    case "stats": return <StatsSlide />;
    case "retail": return <RetailSlide />;
    case "luxury": return <LuxurySlide />;
    case "dining": return <DiningSlide />;
    case "entertainment": return <EntertainmentSlide />;
    case "events-cta": return <EventsCTASlide />;
    default: return <HeroSlide />;
  }
}

function HeroSlide() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <video className="w-full h-full object-cover" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=80">
          <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-city-while-flying-4788-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/95" />
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 text-center px-4 sm:px-6 max-w-5xl w-full">
        <motion.p variants={fadeUp} className="text-accent-gold text-[10px] sm:text-xs tracking-[0.4em] sm:tracking-[0.6em] uppercase mb-6 sm:mb-10">
          {MALL_INFO.location}
        </motion.p>

        <motion.h1 variants={fadeUp} className="text-4xl sm:text-6xl md:text-7xl lg:text-[8rem] xl:text-[10rem] font-bold tracking-tight mb-6 sm:mb-10 leading-none">
          <span className="bg-gradient-to-r from-accent-gold via-accent-gold-light to-accent-gold bg-clip-text text-transparent">
            {MALL_INFO.name}
          </span>
        </motion.h1>

        <motion.p variants={fadeUp} className="text-lg sm:text-xl md:text-2xl lg:text-4xl text-white/50 font-light">
          Where Worlds Converge
        </motion.p>
      </motion.div>
    </div>
  );
}

function StatsSlide() {
  return (
    <div className="relative w-full h-full flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80" alt="" fill className="object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/98 to-background-dark/95" />
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <motion.div variants={fadeUp} className="mb-8 sm:mb-12 lg:mb-16">
          <p className="text-accent-gold text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6">Overview</p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-3 sm:mb-4">
            By The Numbers
          </h2>
          <p className="text-white/30 text-sm sm:text-lg lg:text-xl max-w-xl">The world's most visited shopping destination</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-10 xl:gap-16">
          {[
            { value: "105M+", label: "Annual Visitors" },
            { value: "502K m²", label: "Total Area" },
            { value: "1,200+", label: "Retail Stores" },
            { value: "#1", label: "Global Ranking" },
          ].map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <p className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-accent-gold to-accent-gold-light bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-white/50 sm:text-white/60 text-xs sm:text-sm lg:text-base mt-1 sm:mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-8 sm:mt-12 lg:mt-16 flex flex-wrap items-center gap-6 sm:gap-10 lg:gap-14">
          {[
            { value: "40%", label: "Tourists" },
            { value: "35%", label: "Residents" },
            { value: "25%", label: "Expatriates" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 sm:gap-4">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{item.value}</span>
              <p className="text-white/40 text-xs sm:text-sm lg:text-base">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function RetailSlide() {
  return (
    <div className="relative w-full h-full flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80" alt="" fill className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-background-dark via-background-dark/98 to-background-dark" />
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div>
            <motion.p variants={fadeUp} className="text-accent-gold text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6">Retail</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6">
              1,200+ Premium Brands
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/40 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 lg:mb-10 max-w-md">
              A curated mix of international flagship stores and exclusive concepts.
            </motion.p>

            <div className="space-y-2 sm:space-y-3 lg:space-y-4">
              {[
                { label: "Fashion & Apparel", value: "400+" },
                { label: "Electronics & Tech", value: "150+" },
                { label: "Sports & Lifestyle", value: "200+" },
                { label: "Home & Design", value: "150+" },
              ].map((item) => (
                <motion.div key={item.label} variants={fadeUp} className="flex items-center justify-between py-2 sm:py-3 border-b border-white/10">
                  <span className="text-white/50 text-xs sm:text-sm lg:text-base">{item.label}</span>
                  <span className="text-accent-gold font-medium text-sm sm:text-base">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div variants={fadeUp} className="hidden lg:grid grid-cols-4 gap-2 sm:gap-3">
            {RETAIL_BRANDS.slice(0, 12).map((brand) => (
              <div key={brand.name} className="aspect-square bg-white/[0.03] rounded-xl flex items-center justify-center p-2 border border-white/5">
                <span className="text-white/40 text-[10px] sm:text-xs font-medium text-center">{brand.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function LuxurySlide() {
  return (
    <div className="relative w-full h-full flex items-center overflow-hidden bg-[#020202]">
      <div className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80" alt="" fill className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202] via-[#020202]/95 to-[#020202]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent-gold/[0.05] to-transparent" />
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-3xl">
          <motion.div variants={fadeUp} className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="w-10 sm:w-14 lg:w-16 h-[1px] bg-gradient-to-r from-accent-gold to-transparent" />
            <p className="text-accent-gold text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase">Luxury</p>
          </motion.div>

          <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
            <span className="text-white block">The Pinnacle of</span>
            <span className="bg-gradient-to-r from-accent-gold to-accent-gold-light bg-clip-text text-transparent">Elegance</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="text-white/40 text-sm sm:text-base lg:text-xl mb-8 sm:mb-10 lg:mb-14 max-w-lg">
            Home to over 85 luxury brands, our dedicated luxury wing offers an exclusive shopping experience.
          </motion.p>

          <div className="grid grid-cols-3 gap-6 sm:gap-8 lg:gap-12 mb-6 sm:mb-8 lg:mb-12">
            {[
              { value: "$2.5B+", label: "Luxury Retail Value" },
              { value: "85+", label: "Luxury Brands" },
              { value: "15K+", label: "VIP Members" },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-accent-gold to-accent-gold-light bg-clip-text text-transparent">{stat.value}</p>
                <p className="text-white/30 text-xs sm:text-sm mt-1 sm:mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2 sm:gap-3">
            {LUXURY_BRANDS.slice(0, 8).map((brand) => (
              <span key={brand.name} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/[0.02] border border-white/10 rounded-full text-white/50 text-xs sm:text-sm">
                {brand.name}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function DiningSlide() {
  return (
    <div className="relative w-full h-full flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80" alt="" fill className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/98 to-background-dark/95" />
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <motion.p variants={fadeUp} className="text-accent-gold text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6">Dining</motion.p>
        <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-8 sm:mb-12 lg:mb-16">
          World Flavors,<br /><span className="text-white/40">One Destination</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {[
            { name: "Fine Dining", count: "40+" },
            { name: "Casual Dining", count: "80+" },
            { name: "Fast Casual", count: "60+" },
            { name: "Cafes & Bars", count: "50+" },
          ].map((item) => (
            <motion.div key={item.name} variants={fadeUp} className="p-4 sm:p-6 lg:p-8 bg-white/[0.02] border border-white/10 rounded-2xl sm:rounded-3xl">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-accent-gold to-accent-gold-light bg-clip-text text-transparent">{item.count}</p>
              <p className="text-white/60 font-medium mt-2 text-xs sm:text-sm lg:text-base">{item.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function EntertainmentSlide() {
  return (
    <div className="relative w-full h-full flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=1920&q=80" alt="" fill className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/85 to-background-dark/80" />
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <motion.p variants={fadeUp} className="text-accent-gold text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6">Entertainment</motion.p>
        <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-3 sm:mb-4">Beyond Shopping</motion.h2>
        <motion.p variants={fadeUp} className="text-white/30 text-sm sm:text-lg lg:text-xl mb-8 sm:mb-12 lg:mb-16">World-class attractions that draw millions</motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {ATTRACTIONS.map((attr) => (
            <motion.div key={attr.name} variants={fadeUp} className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden">
              <Image src={attr.image} alt={attr.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-5">
                <h3 className="text-white font-semibold text-sm sm:text-base lg:text-lg mb-0.5 sm:mb-1">{attr.name}</h3>
                <p className="text-white/40 text-[10px] sm:text-xs lg:text-sm">{attr.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function EventsCTASlide() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80" alt="" fill className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/95 to-background-dark" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[700px] lg:w-[800px] h-[600px] sm:h-[700px] lg:h-[800px] bg-accent-gold/[0.04] rounded-full blur-[150px] sm:blur-[180px] lg:blur-[200px]" />
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
        <motion.p variants={fadeUp} className="text-accent-gold text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-4 sm:mb-6 lg:mb-8">Events</motion.p>
        <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 leading-tight">
          Host Your<br /><span className="bg-gradient-to-r from-accent-gold to-accent-gold-light bg-clip-text text-transparent">Next Event</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="text-white/40 text-sm sm:text-base lg:text-xl mb-8 sm:mb-10 lg:mb-14 max-w-xl mx-auto">
          From intimate gatherings to 10,000+ seat concerts. Our venues host the world's most memorable events.
        </motion.p>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-10 lg:mb-12">
          {[
            { value: "10,000+", label: "Venue Capacity" },
            { value: "Indoor & Outdoor", label: "Flexible Spaces" },
          ].map((spec) => (
            <motion.div key={spec.label} variants={fadeUp} className="p-4 sm:p-6 lg:p-8 bg-white/[0.02] border border-white/10 rounded-2xl sm:rounded-3xl">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-accent-gold to-accent-gold-light bg-clip-text text-transparent">{spec.value}</p>
              <p className="text-white/30 text-xs sm:text-sm mt-1 sm:mt-2">{spec.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-5">
          <button className="w-full sm:w-auto px-6 sm:px-8 lg:px-10 py-3 sm:py-4 bg-gradient-to-r from-accent-gold to-accent-gold-light text-black font-semibold sm:font-bold rounded-full flex items-center justify-center gap-2 hover:shadow-lg transition-all text-sm sm:text-base">
            <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
            Book a Venue
          </button>
          <button className="w-full sm:w-auto px-6 sm:px-8 lg:px-10 py-3 sm:py-4 bg-white/[0.05] border border-white/20 text-white rounded-full flex items-center justify-center gap-2 hover:bg-white/[0.1] transition-all text-sm sm:text-base">
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
            Contact Sales
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
