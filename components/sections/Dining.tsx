"use client";

import { useState } from "react";
import Image from "next/image";
import { Utensils, ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks";
import { Card } from "@/components/ui";
import { RESTAURANTS, CUISINE_CATEGORIES, DINING_TAGS } from "@/data/mall";

export function Dining() {
  const [ref, isInView] = useInView({ margin: "-80px" });
  const [activeCuisine, setActiveCuisine] = useState<string>("All");

  const filteredRestaurants =
    activeCuisine === "All"
      ? RESTAURANTS
      : RESTAURANTS.filter((r) => r.cuisine === activeCuisine);

  return (
    <section id="dining" className="relative py-32 px-6">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt=""
          fill
          className="object-cover opacity-[0.04]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/98 to-background-dark" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-accent-gold text-xs tracking-[0.25em] uppercase mb-4">
            Culinary Journey
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Dining & <span className="text-gradient">Lifestyle</span>
          </h2>
          <p className="text-text-secondary text-base max-w-xl mx-auto">
            Over 200 restaurants and cafes offering world cuisines
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card hover={false} className="overflow-hidden p-0 aspect-video">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80"
                alt="Dining Experience"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-white/25 transition-colors">
                  <Play className="w-6 h-6 text-white ml-1" />
                </button>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-5"
          >
            <h3 className="text-2xl font-bold text-white">A Global Feast</h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              From Michelin-starred experiences to casual street food, Dubai
              Mall offers a culinary journey spanning continents. Our curated
              selection includes over 200 dining options from casual cafes to
              fine dining establishments.
            </p>
            <div className="flex flex-wrap gap-2">
              {DINING_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] rounded-full text-xs text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {CUISINE_CATEGORIES.map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => setActiveCuisine(cuisine)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                activeCuisine === cuisine
                  ? "bg-accent-gold text-black"
                  : "bg-white/[0.04] text-text-secondary hover:text-white border border-white/[0.06]"
              }`}
            >
              {cuisine}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {filteredRestaurants.map((restaurant, index) => (
            <motion.button
              key={restaurant.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
              onClick={() => {}}
              className="bg-background-card/40 border border-white/[0.06] rounded-xl p-4 text-center hover:border-accent-gold/40 hover:bg-background-card/60 transition-all duration-200 group"
            >
              <div className="w-9 h-9 mx-auto mb-2 rounded-lg bg-accent-gold/10 flex items-center justify-center group-hover:bg-accent-gold/15 transition-colors">
                <Utensils className="w-4 h-4 text-accent-gold" />
              </div>
              <p className="text-xs font-medium text-white group-hover:text-accent-gold transition-colors">
                {restaurant.name}
              </p>
              <p className="text-[10px] text-text-muted mt-0.5">
                {restaurant.cuisine}
              </p>
            </motion.button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-10 text-center"
        >
          <button className="inline-flex items-center gap-2 text-accent-gold hover:text-accent-gold-light transition-colors text-sm group">
            <span>View All Restaurants</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
