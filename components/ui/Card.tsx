"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode, HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  glowing?: boolean;
}

export function Card({
  children,
  className,
  hover = true,
  glowing = false,
  onClick,
}: CardProps) {
  return (
    <motion.div
      className={cn(
        "bg-background-card border border-white/[0.08] rounded-2xl p-6 transition-all duration-300",
        hover && "hover:border-accent-gold/40",
        glowing && "hover:shadow-[0_0_30px_-5px_rgba(212,175,55,0.15)]",
        className,
      )}
      whileHover={hover ? { y: -4 } : {}}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
