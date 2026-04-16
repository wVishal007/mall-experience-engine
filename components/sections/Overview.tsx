"use client";

import Image from "next/image";
import { Users, MapPin, ShoppingBag, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks";
import { useAnimatedCounter, formatNumber } from "@/hooks/useAnimatedCounter";
import { KEY_STATS } from "@/data/mall";

const iconMap = {
  Users,
  MapPin,
  ShoppingBag,
  Award,
};

interface StatCardProps {
  stat: (typeof KEY_STATS)[number];
  index: number;
  isInView: boolean;
}

function StatCard({ stat, index, isInView }: StatCardProps) {
  const { ref, value } = useAnimatedCounter(stat.value, 2000);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-background-card/50 border border-white/[0.06] rounded-2xl p-8 text-center hover:border-accent-gold/30 transition-colors group"
    >
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-gold/10 mb-5 group-hover:bg-accent-gold/15 transition-colors">
        {(() => {
          const Icon = iconMap[stat.label as keyof typeof iconMap] || Award;
          return <Icon className="w-5 h-5 text-accent-gold" />;
        })()}
      </div>
      <span
        ref={ref}
        className="text-4xl md:text-5xl font-bold text-accent-gold mb-2"
      >
        {formatNumber(Math.round(value))}
        {stat.suffix}
      </span>
      <h3 className="text-base font-semibold text-white mb-1">{stat.label}</h3>
      <p className="text-text-secondary text-sm">{stat.description}</p>
    </motion.div>
  );
}

export function Overview() {
  const [ref, isInView] = useInView({ margin: "-80px" });

  return (
    <section
      id="overview"
      className="relative min-h-screen flex items-center py-32 px-6"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=1920&q=80"
          alt=""
          fill
          className="object-cover opacity-10"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/95 to-background-dark" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent-gold text-xs tracking-[0.25em] uppercase mb-4">
            By The Numbers
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">
            The World's Premier{" "}
            <span className="text-gradient">Destination</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {KEY_STATS.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-6 glass rounded-full px-6 py-3">
            <span className="text-text-secondary text-xs">Featured in</span>
            <div className="flex gap-4 text-text-muted text-xs">
              {["Forbes", "Bloomberg", "CNN", "BBC"].map((outlet, i) => (
                <span key={outlet}>
                  {outlet}
                  {i < 3 && <span className="mx-3 opacity-30">•</span>}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
