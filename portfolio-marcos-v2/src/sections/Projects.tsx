"use client";

import { projects } from "@/data/siteData";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import React, { useRef, useState, useEffect, MouseEvent } from "react";
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";

function ProjectCard({ project, index, isDesktop, prefersReducedMotion }: { project: typeof projects[0]; index: number; isDesktop: boolean; prefersReducedMotion: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Hover 3D and Glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRotateX = useTransform(mouseY, [-200, 200], [3, -3]);
  const cardRotateY = useTransform(mouseX, [-200, 200], [-4, 4]);
  const springRotateX = useSpring(cardRotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(cardRotateY, { stiffness: 300, damping: 30 });
  
  // Mouse reactive glow
  const glowX = useMotionValue(-1000);
  const glowY = useMotionValue(-1000);
  const glowBackground = useMotionTemplate`radial-gradient(300px circle at ${glowX}px ${glowY}px, rgba(255,107,0,0.06), transparent 80%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion || !isDesktop) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glowX.set(-1000);
    glowY.set(-1000);
  };

  // Scroll Parallax for internal image
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const Wrapper = project.url ? "a" : "div";

  // Entrance Variants based on index and device
  const getEntrance = () => {
    if (prefersReducedMotion) {
      return { initial: { opacity: 0 }, animate: { opacity: 1 } };
    }
    if (!isDesktop) {
      return { 
        initial: { opacity: 0, y: 80, scale: 0.90 }, 
        animate: { opacity: 1, y: 0, scale: 1 } 
      };
    }
    switch(index) {
      case 0: return { initial: { opacity: 0, x: -100, y: 60, scale: 0.90, filter: "blur(6px)" }, animate: { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" } };
      case 1: return { initial: { opacity: 0, x: 100, y: 60, scale: 0.90, filter: "blur(0px)" }, animate: { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" } };
      case 2: return { initial: { opacity: 0, y: 100, scale: 0.88 }, animate: { opacity: 1, y: 0, scale: 1 } };
      case 3: return { initial: { opacity: 0, y: 100, x: 40, scale: 0.88 }, animate: { opacity: 1, y: 0, x: 0, scale: 1 } };
      default: return { initial: { opacity: 0, y: 100, scale: 0.90 }, animate: { opacity: 1, y: 0, scale: 1 } };
    }
  };

  const entrance = getEntrance();

  return (
    <motion.div
      ref={cardRef}
      initial={entrance.initial}
      whileInView={entrance.animate}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group flex flex-col relative"
      style={{ perspective: 1200 }}
    >
      {/* @ts-ignore */}
      <Wrapper
        href={project.url || undefined}
        target={project.url ? "_blank" : undefined}
        rel={project.url ? "noopener noreferrer" : undefined}
        className={`block relative flex flex-col h-full ${project.url ? "cursor-pointer" : "cursor-default"}`}
      >
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          whileHover={isDesktop && !prefersReducedMotion ? { y: -6, scale: 1.01 } : {}}
          style={isDesktop && !prefersReducedMotion ? { rotateX: springRotateX, rotateY: springRotateY } : {}}
          className="flex flex-col flex-1 relative bg-background rounded-3xl z-10 transition-shadow duration-300 group-hover:shadow-[0_20px_40px_rgba(255,107,0,0.06)]"
        >
          {/* Mouse Reactive Glow Layer */}
          <motion.div 
            className="absolute inset-0 z-20 pointer-events-none rounded-3xl"
            style={{ background: glowBackground }}
          />

          {/* Image Container */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-8 bg-border shadow-md">
            <motion.div 
              style={prefersReducedMotion ? {} : { y: imageY }}
              className="absolute -inset-6"
            >
              <motion.div 
                initial={prefersReducedMotion ? {} : { scale: 1.10, y: 25 }}
                whileInView={prefersReducedMotion ? {} : { scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="w-full h-full relative group-hover:scale-[1.04] transition-transform duration-700 ease-out"
              >
                <Image 
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Info Container with Stagger */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
            }}
            className="flex flex-col flex-1 px-1"
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold tracking-wider text-text-secondary uppercase">
                {project.category}
              </span>
              <span className="text-xs font-medium text-tag-text px-2 py-1 bg-tag-bg rounded-md border border-border">
                {project.year}
              </span>
            </motion.div>

            <motion.h3 variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </motion.h3>
            
            <motion.p variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="text-text-secondary mb-6 leading-relaxed">
              {project.description}
            </motion.p>
            
            <div className="mt-auto">
              <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="flex flex-wrap items-center gap-2">
                {project.technologies.map(tech => (
                  <span key={tech} className="px-3 py-1.5 text-xs font-medium bg-tag-bg border border-border rounded-full text-tag-text">
                    {tech}
                  </span>
                ))}
              </motion.div>

              {project.url && (
                <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="flex items-center gap-4 border-t border-border/60 pt-6 mt-6">
                  <span className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-full transition-all bg-foreground text-background dark:bg-border dark:text-[#F5F5F5] group-hover:bg-primary dark:group-hover:bg-primary dark:group-hover:text-white shadow-sm">
                    Ver projeto
                    <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </Wrapper>
    </motion.div>
  );
}

export function Projects() {
  const [isDesktop, setIsDesktop] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const sectionScale = useTransform(scrollYProgress, [0, 0.4], [0.95, 1]);
  const bgGlowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 0]);

  return (
    <section ref={sectionRef} id="projetos" className="section-padding bg-background-secondary relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <motion.div 
        style={{ opacity: bgGlowOpacity }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,107,0,0.03)_0%,_transparent_70%)] pointer-events-none" 
      />

      <motion.div 
        style={isDesktop && !prefersReducedMotion ? { scale: sectionScale } : {}}
        className="container-custom relative z-10"
      >
        
        {/* Sticky Header Container */}
        <div className={`max-w-[760px] mb-12 md:mb-16 ${isDesktop ? 'lg:sticky lg:top-32 lg:z-20' : ''}`}>
          <motion.h2 
            initial={{ opacity: 0, y: 70, scale: 0.92, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Meus Projetos
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-text-secondary text-lg mb-8 bg-background-secondary/80 backdrop-blur-sm rounded-lg py-2"
          >
            Uma amostra dos meus trabalhos recentes unindo design estratégico e desenvolvimento moderno para experiências digitais únicas.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-sm text-text-secondary font-medium flex items-center bg-background-secondary/80 backdrop-blur-sm w-fit"
          >
            <span className="text-primary mr-2 text-xl leading-none">&bull;</span>
            <span>Projetos demonstrativos</span>
          </motion.div>
        </div>

        {/* Grade dos Projetos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 relative z-10 lg:mt-32">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              isDesktop={isDesktop} 
              prefersReducedMotion={prefersReducedMotion} 
            />
          ))}
        </div>
        
      </motion.div>
    </section>
  );
}
