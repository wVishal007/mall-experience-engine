"use client";

import { motion } from "framer-motion";
import { PresentationProvider, Presentation } from "@/components/presentation";
import { Navbar, ScrollProgress } from "@/components/navigation";
import { Hero, Overview, WhyProperty, Retail, Luxury, Dining, Entertainment, Events } from "@/components/sections";
import { Footer } from "@/components/Footer";

function Website() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      <Navbar />
      <ScrollProgress />
      <Hero />
      <Overview />
      <WhyProperty />
      <Retail />
      <Luxury />
      <Dining />
      <Entertainment />
      <Events />
      <Footer />
    </motion.div>
  );
}

export default function Home() {
  return (
    <PresentationProvider>
      <Presentation />
      <Website />
    </PresentationProvider>
  );
}
