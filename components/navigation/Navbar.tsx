"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollSpy } from "@/hooks";
import { NAVIGATION_ITEMS } from "@/data/mall";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { activeSection, scrollToSection } = useScrollSpy(NAVIGATION_ITEMS);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
      >
        <div className="glass rounded-full px-3 py-5 flex flex-col gap-3 items-center">
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="group relative flex items-center justify-end"
            >
              <motion.div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activeSection === item.id
                    ? "bg-accent-gold scale-125"
                    : "bg-white/30 hover:bg-white/60"
                }`}
              />
              <span className="absolute right-7 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-white bg-background-card px-2 py-1 rounded">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </motion.nav>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed top-5 right-5 z-50 lg:hidden glass rounded-full p-2.5"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </motion.button>

      <motion.div
        initial={{ opacity: 0, x: "100%" }}
        animate={{ opacity: 1, x: isOpen ? 0 : "100%" }}
        transition={{ duration: 0.3 }}
        className={`fixed inset-0 z-40 lg:hidden bg-background-dark/98 backdrop-blur-xl pt-20 px-8 ${
          !isOpen && "pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-5">
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-xl font-medium text-left transition-colors ${
                activeSection === item.id
                  ? "text-accent-gold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </motion.div>
    </>
  );
}
