"use client";

import { HeroContent } from "@/components/HeroContent";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const glowOpacity = useTransform(scrollYProgress, [0.5, 1], [0, 0.4]);

  return (
    <section ref={containerRef} id="inicio" className="relative min-h-screen pt-32 pb-12 flex flex-col justify-center overflow-hidden bg-grid-pattern">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-0 dark:opacity-100 transition-opacity duration-1000 pointer-events-none" />
      
      {/* Orange Glow for transition to About */}
      <motion.div 
        style={{ opacity: glowOpacity }}
        className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-[rgba(255,107,0,0.08)] to-transparent pointer-events-none z-0" 
      />

      <HeroContent />
    </section>
  );
}
