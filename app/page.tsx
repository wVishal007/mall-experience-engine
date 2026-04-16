"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/loading/LoadingScreen";
import { Navbar, ScrollProgress } from "@/components/navigation";
import {
  Hero,
  Overview,
  WhyProperty,
  Retail,
  Luxury,
  Dining,
  Entertainment,
  Events,
} from "@/components/sections";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <AnimatePresence>
      {isLoading && <LoadingScreen />}

      <main className="relative">
        <ScrollProgress />
        <Navbar />

        <div onAnimationEnd={() => setIsLoading(false)}>
          <Hero />
          <Overview />
          <WhyProperty />
          <Retail />
          <Luxury />
          <Dining />
          <Entertainment />
          <Events />
          <Footer />
        </div>
      </main>
    </AnimatePresence>
  );
}
