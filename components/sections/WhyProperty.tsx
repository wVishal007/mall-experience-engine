"use client";

import Image from "next/image";
import {
  MapPin,
  Globe,
  Users,
  TrendingUp,
  Building2,
  Train,
} from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks";
import { Card } from "@/components/ui";
import {
  PROPERTY_INSIGHTS,
  DEMOGRAPHICS,
  FOOTFALL_INSIGHTS,
  MALL_INFO,
} from "@/data/mall";

const iconMap = {
  Global: Globe,
  Users: Users,
  TrendingUp: TrendingUp,
  Building2: Building2,
};

export function WhyProperty() {
  const [ref, isInView] = useInView({ margin: "-80px" });

  return (
    <section id="why-property" className="relative py-32 px-6">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=1920&q=80"
          alt=""
          fill
          className="object-cover opacity-[0.07]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/98 to-background-dark" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent-gold text-xs tracking-[0.25em] uppercase mb-4">
            Strategic Advantage
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why This <span className="text-gradient">Property</span>
          </h2>
          <p className="text-text-secondary text-base max-w-xl mx-auto">
            Unmatched location, unprecedented footfall, and an ecosystem
            designed for success
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <Card
              className="relative overflow-hidden aspect-[4/3]"
              hover={false}
            >
              <Image
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80"
                alt="Dubai Mall Location"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-background-dark/70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-accent-gold mx-auto mb-3" />
                  <p className="text-text-secondary text-sm">
                    {MALL_INFO.location}
                  </p>
                  <p className="text-white font-medium mt-1">
                    Sheikh Zayed Road
                  </p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-text-muted">
                <Train className="w-4 h-4" />
                <span>Metro Connected</span>
              </div>
            </Card>

            <Card hover={false} className="p-6">
              <h3 className="text-lg font-semibold mb-5">
                Visitor Demographics
              </h3>
              <div className="space-y-5">
                {DEMOGRAPHICS.map((demo, index) => (
                  <div key={demo.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-text-secondary">{demo.label}</span>
                      <span className="text-white font-medium">
                        {demo.percentage}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-accent-gold rounded-full"
                        initial={{ width: 0 }}
                        animate={
                          isInView ? { width: `${demo.percentage}%` } : {}
                        }
                        transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {PROPERTY_INSIGHTS.map((insight, index) => {
              const Icon =
                iconMap[insight.title.split(" ")[0] as keyof typeof iconMap] ||
                Globe;
              return (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.08 }}
                >
                  <Card className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-accent-gold" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white mb-1">
                          {insight.title}
                        </h4>
                        <p className="text-text-secondary text-sm">
                          {insight.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-gradient-to-br from-accent-gold/15 to-transparent border border-accent-gold/30 rounded-2xl p-6 mt-6"
            >
              <h4 className="text-accent-gold font-medium mb-1">
                Footfall Insights
              </h4>
              <p className="text-text-secondary text-xs mb-4">
                Peak hours: 6PM - 10PM daily
              </p>
              <div className="flex gap-6">
                {[
                  {
                    value: FOOTFALL_INSIGHTS.peakHour,
                    label: FOOTFALL_INSIGHTS.peakHourLabel,
                  },
                  {
                    value: FOOTFALL_INSIGHTS.avgDwell,
                    label: FOOTFALL_INSIGHTS.avgDwellLabel,
                  },
                  {
                    value: FOOTFALL_INSIGHTS.repeatVisitors,
                    label: FOOTFALL_INSIGHTS.repeatVisitorsLabel,
                  },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
