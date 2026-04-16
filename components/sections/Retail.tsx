"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useInView } from "@/hooks";
import { Modal, Button } from "@/components/ui";
import { RETAIL_BRANDS, BRAND_CATEGORIES } from "@/data/mall";

export function Retail() {
  const [ref, isInView] = useInView({ margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedBrand, setSelectedBrand] = useState<
    (typeof RETAIL_BRANDS)[0] | null
  >(null);

  const filteredBrands =
    activeCategory === "All"
      ? RETAIL_BRANDS
      : RETAIL_BRANDS.filter((b) => b.category === activeCategory);

  return (
    <section id="retail" className="relative py-32 px-6">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
          alt=""
          fill
          className="object-cover opacity-[0.04]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark to-background-dark" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-accent-gold text-xs tracking-[0.25em] uppercase mb-4">
            Shopping Experience
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            World-Class <span className="text-gradient">Retail</span>
          </h2>
          <p className="text-text-secondary text-base max-w-xl mx-auto">
            Over 1,200 brands across fashion, electronics, sports, and lifestyle
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {BRAND_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "bg-accent-gold text-black"
                  : "bg-white/[0.04] text-text-secondary hover:text-white border border-white/[0.06]"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3"
        >
          {filteredBrands.map((brand, index) => (
            <motion.button
              key={brand.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.15 + index * 0.03 }}
              onClick={() => setSelectedBrand(brand)}
              className="aspect-square bg-background-card/40 border border-white/[0.06] rounded-xl p-4 flex items-center justify-center hover:border-accent-gold/40 hover:bg-background-card/60 transition-all duration-200 group"
            >
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-white/[0.04] flex items-center justify-center group-hover:bg-accent-gold/10 transition-colors">
                  <ShoppingBag className="w-4 h-4 text-text-secondary group-hover:text-accent-gold transition-colors" />
                </div>
                <p className="text-xs font-medium text-white group-hover:text-accent-gold transition-colors">
                  {brand.name}
                </p>
                <p className="text-[10px] text-text-muted mt-0.5">
                  {brand.category}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <button className="inline-flex items-center gap-2 text-accent-gold hover:text-accent-gold-light transition-colors text-sm group">
            <span>View All Brands</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      <Modal isOpen={!!selectedBrand} onClose={() => setSelectedBrand(null)}>
        {selectedBrand && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-xl bg-accent-gold/10 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-accent-gold" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {selectedBrand.name}
                </h3>
                <p className="text-text-secondary text-sm">
                  Premium Retail Partner
                </p>
              </div>
            </div>
            <div className="space-y-4 text-text-secondary text-sm">
              <p>
                {selectedBrand.name} is a flagship tenant at Dubai Mall,
                offering an unparalleled shopping experience with the latest
                collections and exclusive products.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/[0.04] rounded-xl p-4">
                  <p className="text-xl font-bold text-accent-gold">500+</p>
                  <p className="text-xs text-text-muted">Square Meters</p>
                </div>
                <div className="bg-white/[0.04] rounded-xl p-4">
                  <p className="text-xl font-bold text-accent-gold">24/7</p>
                  <p className="text-xs text-text-muted">Operations</p>
                </div>
              </div>
              <Button className="w-full mt-2">Request Partnership</Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
