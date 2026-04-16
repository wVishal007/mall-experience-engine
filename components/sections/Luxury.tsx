"use client";

import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks";
import { Card } from "@/components/ui";
import { LUXURY_BRANDS, LUXURY_STATS } from "@/data/mall";

export function Luxury() {
  const [ref, isInView] = useInView({ margin: "-80px" });

  return (
    <section id="luxury" className="relative py-32 px-6 bg-[#0a0a0a]">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80"
          alt=""
          fill
          className="object-cover opacity-[0.15]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/98 to-[#0a0a0a]" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-gold/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-gold/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-accent-gold text-xs tracking-[0.25em] uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exclusive Collection</span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-gradient">Luxury</span> Redefined
          </h2>
          <p className="text-text-secondary text-base max-w-xl mx-auto">
            Home to the world's most prestigious fashion houses and exclusive
            boutiques
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-12"
        >
          <Card hover={false} className="overflow-hidden p-0">
            <div className="relative h-[50vh]">
              <Image
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80"
                alt="Luxury Shopping"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  The Address for Luxury
                </h3>
                <p className="text-text-secondary text-sm max-w-lg">
                  Experience an unparalleled collection of haute couture, fine
                  jewelry, and bespoke services in the heart of Dubai Mall.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {LUXURY_BRANDS.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
              className="group"
            >
              <Card
                hover={false}
                className="p-6 text-center relative overflow-hidden h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center group-hover:border-accent-gold/40 transition-colors">
                    <Sparkles className="w-5 h-5 text-accent-gold" />
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-0.5 group-hover:text-accent-gold transition-colors">
                    {brand.name}
                  </h4>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider">
                    {brand.category}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="text-center mb-12"
        >
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-gold/15 to-accent-gold/10 border border-accent-gold/20 text-accent-gold rounded-full hover:bg-accent-gold/20 transition-all duration-200 text-sm group">
            <span>Explore Luxury Directory</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <div className="grid grid-cols-3 gap-8 text-center">
          {LUXURY_STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
            >
              <p className="text-3xl md:text-4xl font-bold text-accent-gold mb-1">
                {stat.value}
              </p>
              <p className="text-text-secondary text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
