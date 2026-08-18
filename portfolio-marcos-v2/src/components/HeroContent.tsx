"use client";

import Image from "next/image";
import { personalInfo, techStackIcons, contact } from "@/data/siteData";
import { motion, useMotionValue, useTransform, useScroll, useSpring } from "framer-motion";
import { MouseEvent, useEffect, useState, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export function HeroContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  
  // Parallax transforms based on absolute scroll position (since Hero is at the top)
  const textY = useTransform(scrollY, [0, 800], [0, -150]);
  const photoY = useTransform(scrollY, [0, 800], [0, -80]);
  const techY = useTransform(scrollY, [0, 800], [0, -40]);
  const heroOpacity = useTransform(scrollY, [0, 600, 800], [1, 1, 0]);
  const heroScale = useTransform(scrollY, [0, 800], [1, 0.95]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smoother springs for the return of the photo
  const smoothMouseX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 100, damping: 30 });
  
  const rotateX = useTransform(smoothMouseY, [-100, 100], [4, -4]);
  const rotateY = useTransform(smoothMouseX, [-100, 100], [-4, 4]);
  const shadowX = useTransform(smoothMouseX, [-100, 100], [10, -10]);
  const shadowY = useTransform(smoothMouseY, [-100, 100], [10, -10]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  return (
    <motion.div 
      ref={containerRef}
      style={{ opacity: heroOpacity, scale: heroScale }}
      className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 py-32 md:py-0 md:min-h-screen"
    >
      {/* Left Column */}
      <motion.div 
        style={prefersReducedMotion ? {} : { y: textY }}
        className="max-w-xl pt-24 md:pt-0 flex flex-col"
      >
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold tracking-wider text-text-secondary uppercase">
            {personalInfo.availability}
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
        >
          <span className="block">Web Designer &</span>
          <span className="block">Front-end Developer</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.25 }}
          className="text-lg text-text-secondary mb-8 leading-relaxed max-w-md"
        >
          {personalInfo.description}
        </motion.p>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.4 }
            }
          }}
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <motion.a 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } }
            }}
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-primary rounded-full hover:bg-orange-500 hover:shadow-[0_4px_20px_rgba(255,107,0,0.4)] transition-all pointer-events-auto"
          >
            Solicitar Orçamento
            <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </motion.a>
          
          <motion.a 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } }
            }}
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            href="#projetos"
            className="group inline-flex items-center justify-center px-8 py-4 text-base font-medium text-foreground hover:text-primary transition-all pointer-events-auto"
          >
            Ver Projetos
          </motion.a>
        </motion.div>

        {/* Tech Stack Marquee */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.6 }}
          style={prefersReducedMotion ? {} : { y: techY }}
          className="w-full overflow-hidden mt-auto"
        >
          <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-6">
            Tecnologias
          </p>
          <div className="relative flex mask-edges">
            <div className={`flex w-max ${prefersReducedMotion ? "" : "animate-marquee hover:[animation-play-state:paused]"}`}>
              {/* LISTA A */}
              <div className="flex gap-4 pr-4">
                {techStackIcons.map((tech, i) => (
                  <div 
                    key={`a-${i}`}
                    className="flex-shrink-0 flex items-center justify-center w-14 h-14 bg-tech-card rounded-xl shadow-sm border border-border/50 hover:border-primary/30 hover:shadow-[0_8px_16px_rgba(255,107,0,0.1)] transition-all hover:-translate-y-1 hover:scale-105 group"
                    title={tech.name}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tech.url} alt={tech.name} className="w-8 h-8 object-contain pointer-events-none group-hover:scale-110 transition-transform" />
                  </div>
                ))}
              </div>
              {/* LISTA B */}
              {!prefersReducedMotion && (
                <div className="flex gap-4 pr-4" aria-hidden="true">
                  {techStackIcons.map((tech, i) => (
                    <div 
                      key={`b-${i}`}
                      className="flex-shrink-0 flex items-center justify-center w-14 h-14 bg-tech-card rounded-xl shadow-sm border border-border/50 hover:border-primary/30 hover:shadow-[0_8px_16px_rgba(255,107,0,0.1)] transition-all hover:-translate-y-1 hover:scale-105 group"
                      title={tech.name}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={tech.url} alt={tech.name} className="w-8 h-8 object-contain pointer-events-none group-hover:scale-110 transition-transform" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Right Column (Photo) */}
      <motion.div 
        style={prefersReducedMotion ? {} : { y: photoY }}
        className="relative lg:ml-auto w-full max-w-md mt-12 lg:mt-0 pb-12 md:pb-0"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 50, filter: "blur(5px)" }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.4 }}
          style={{ perspective: 1000 }}
          className="relative"
        >
          {/* Subtle glow behind the photo */}
          <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full mix-blend-screen pointer-events-none" />

          <motion.div
            style={prefersReducedMotion ? {} : { 
              rotateX, 
              rotateY,
              boxShadow: useTransform(() => `${shadowX.get()}px ${shadowY.get()}px 30px rgba(0,0,0,0.1)`)
            }}
            onMouseMove={prefersReducedMotion ? undefined : handleMouseMove}
            onMouseLeave={prefersReducedMotion ? undefined : handleMouseLeave}
            className="relative w-full aspect-[4/5] bg-foreground rounded-[32px] overflow-hidden shadow-2xl transition-transform ease-out duration-200 group"
          >
            <Image 
              src="/images/marcos-hero-enhanced.jpg" 
              alt={personalInfo.name}
              fill
              className={`object-cover object-top transition-transform duration-700 ease-out pointer-events-none ${prefersReducedMotion ? "" : "group-hover:scale-[1.03]"}`}
              priority
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </motion.div>

          {/* Floating Card Top Right - Disponível */}
          <motion.div 
            initial={{ opacity: 0, x: -30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.9 }}
            className="absolute -top-4 -right-4 md:-right-8 bg-float-card py-3 px-5 rounded-3xl shadow-xl border border-border/60 flex items-center gap-2 pointer-events-none z-20"
          >
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-sm font-semibold text-foreground">DISPONÍVEL</span>
            </motion.div>
          </motion.div>

          {/* Floating Card Bottom Right - Experiência */}
          <motion.div 
            initial={{ opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 1.1 }}
            className="absolute -bottom-8 -right-4 md:-right-12 bg-float-card p-5 rounded-3xl shadow-xl border border-border/60 max-w-[200px] pointer-events-none z-20"
          >
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-primary">✨</span>
                <span className="font-bold text-foreground">{personalInfo.yearsExperience} anos</span>
              </div>
              <p className="text-xs text-text-secondary leading-tight">
                Transformando ideias em soluções digitais
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
