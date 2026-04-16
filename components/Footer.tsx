"use client";

import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { MALL_INFO } from "@/data/mall";

const quickLinks = [
  "Overview",
  "Retail",
  "Luxury",
  "Dining",
  "Entertainment",
  "Events",
];
const partnershipLinks = [
  "Leasing",
  "Sponsorship",
  "Advertising",
  "Media Assets",
  "Contact",
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-20 px-6 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-3">
              <span className="text-gradient">
                {MALL_INFO.name.split(" ")[0]}
              </span>{" "}
              <span className="text-white">{MALL_INFO.name.split(" ")[1]}</span>
            </h2>
            <p className="text-text-secondary text-sm max-w-sm mb-5">
              The world's most visited shopping and entertainment destination,
              where luxury meets lifestyle.
            </p>
            <div className="space-y-2.5 text-text-secondary text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent-gold flex-shrink-0" />
                <span>{MALL_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent-gold flex-shrink-0" />
                <span>{MALL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent-gold flex-shrink-0" />
                <span>{MALL_INFO.email}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-white mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="hover:text-accent-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-white mb-4 text-sm">Partnership</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              {partnershipLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="hover:text-accent-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.05] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs">
            © 2026 {MALL_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-text-muted text-xs">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>

      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-accent-gold text-black flex items-center justify-center shadow-lg shadow-accent-gold/20 hover:bg-accent-gold-light transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowUp className="w-4 h-4" />
      </motion.button>
    </footer>
  );
}
