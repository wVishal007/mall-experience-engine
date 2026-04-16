"use client";

import Image from "next/image";
import { Gamepad2, Fish, Snowflake, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks";
import { Card } from "@/components/ui";
import { ATTRACTIONS, ENTERTAINMENT_STATS } from "@/data/mall";

const iconMap: Record<string, typeof Gamepad2> = {
  "Dubai Aquarium": Fish,
  "Underwater Zoo": Fish,
  "Ice Rink": Snowflake,
  "SEGA Republic": Gamepad2,
};

export function Entertainment() {
  const [ref, isInView] = useInView({ margin: "-80px" });

  return (
    <section id="entertainment" className="relative py-32 px-6">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=1920&q=80"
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
          className="text-center mb-12"
        >
          <p className="text-accent-gold text-xs tracking-[0.25em] uppercase mb-4">
            Beyond Shopping
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Attractions & <span className="text-gradient">Entertainment</span>
          </h2>
          <p className="text-text-secondary text-base max-w-xl mx-auto">
            World-class attractions that draw millions of visitors year-round
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 mb-12">
          {ATTRACTIONS.map((attraction, index) => {
            const Icon = iconMap[attraction.name] || Sparkles;
            return (
              <motion.div
                key={attraction.name}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <Card hover={false} className="p-0 overflow-hidden">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={attraction.image}
                      alt={attraction.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/30 to-transparent" />
                    <div className="absolute inset-0 bg-background-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-full bg-accent-gold/20 backdrop-blur-sm flex items-center justify-center">
                          <Icon className="w-4 h-4 text-accent-gold" />
                        </div>
                        <h3 className="text-lg font-bold text-white">
                          {attraction.name}
                        </h3>
                      </div>
                      <p className="text-text-secondary text-sm">
                        {attraction.description}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-accent-gold text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span>Learn More</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                  Dubai Fountain
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  The world's largest choreographed fountain system, set on the
                  30-acre Burj Lake. Featuring water performances synchronized
                  to music, the fountain shoots water as high as 500 feet.
                </p>
                <button className="inline-flex items-center gap-2 text-accent-gold hover:text-accent-gold-light transition-colors text-sm group">
                  <span>View Performance Schedule</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80"
                  alt="Dubai Fountain"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/60 to-transparent" />
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {ENTERTAINMENT_STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.08 }}
            >
              <Card hover={false} className="p-5 text-center">
                <p className="text-2xl md:text-3xl font-bold text-accent-gold mb-1">
                  {stat.value}
                </p>
                <p className="text-text-secondary text-xs">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
