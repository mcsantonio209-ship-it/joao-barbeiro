"use client";

import { services } from "@/data/siteData";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { useRef, useState, useEffect, MouseEvent } from "react";

function ServiceCard({ service, index, isDesktop, prefersReducedMotion }: { service: typeof services[0]; index: number; isDesktop: boolean; prefersReducedMotion: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Hover 3D and Glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRotateX = useTransform(mouseY, [-200, 200], [2, -2]);
  const cardRotateY = useTransform(mouseX, [-200, 200], [-3, 3]);
  const springRotateX = useSpring(cardRotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(cardRotateY, { stiffness: 300, damping: 30 });
  
  const glowX = useMotionValue(-1000);
  const glowY = useMotionValue(-1000);
  const glowBackground = useMotionTemplate`radial-gradient(250px circle at ${glowX}px ${glowY}px, rgba(255,107,0,0.08), transparent 80%)`;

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

  // Entrance Variations
  const getEntrance = () => {
    if (prefersReducedMotion) return { initial: { opacity: 0 }, animate: { opacity: 1 } };
    if (!isDesktop) return { initial: { opacity: 0, y: 60, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 } };
    
    // Alternating horizontal entrances on desktop
    const xDirection = index % 2 === 0 ? -80 : 80;
    return {
      initial: { opacity: 0, x: xDirection, y: 30, scale: 0.93 },
      animate: { opacity: 1, x: 0, y: 0, scale: 1 }
    };
  };

  const entrance = getEntrance();

  return (
    <motion.div
      ref={cardRef}
      initial={entrance.initial}
      whileInView={entrance.animate}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group flex flex-col relative"
      style={{ perspective: 1200 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={isDesktop && !prefersReducedMotion ? { y: -5, scale: 1.01 } : {}}
        style={isDesktop && !prefersReducedMotion ? { rotateX: springRotateX, rotateY: springRotateY } : {}}
        className="flex flex-col flex-1 relative bg-card border border-border p-8 rounded-2xl hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all z-10 overflow-hidden"
      >
        <motion.div 
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ background: glowBackground }}
        />

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
          }}
          className="relative z-10 flex flex-col h-full"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 rounded-xl bg-background-secondary flex items-center justify-center text-foreground group-hover:text-primary group-hover:bg-primary/10 transition-colors group-hover:scale-110">
              <service.icon strokeWidth={1.5} />
            </div>
            <span className="text-2xl font-bold text-border group-hover:text-primary/30 transition-colors">
              {service.id}
            </span>
          </motion.div>
          <motion.h3 variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="text-xl font-bold mb-3">{service.title}</motion.h3>
          <motion.p variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="text-text-secondary leading-relaxed text-sm">
            {service.description}
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Services() {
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

  const sectionScale = useTransform(scrollYProgress, [0, 0.5], [0.96, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.8, 0]);

  return (
    <section ref={sectionRef} id="servicos" className="section-padding bg-background relative overflow-hidden">
      
      {/* Scroll-based ambient glow transitioning from Projects */}
      <motion.div 
        style={{ opacity: glowOpacity }}
        className="absolute top-0 inset-x-0 h-[600px] bg-[radial-gradient(ellipse_at_top,_rgba(255,107,0,0.06)_0%,_transparent_70%)] pointer-events-none" 
      />

      <motion.div 
        style={isDesktop && !prefersReducedMotion ? { scale: sectionScale } : {}}
        className="container-custom relative z-10"
      >
        <div className={`mb-16 md:mb-20 text-center md:text-left ${isDesktop ? 'lg:sticky lg:top-32 lg:z-20' : ''}`}>
          <motion.h2 
            initial={{ opacity: 0, y: 80, scale: 0.92, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Como posso ajudar
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="text-text-secondary text-lg max-w-xl md:mx-0 mx-auto bg-background/80 backdrop-blur-sm py-2"
          >
            Soluções digitais completas para elevar o nível da sua marca e gerar mais resultados.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 lg:mt-32">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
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
