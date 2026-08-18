"use client";

import { personalInfo, contact } from "@/data/siteData";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect, MouseEvent } from "react";

function MagneticButton({ children, href, prefersReducedMotion }: { children: React.ReactNode, href: string, prefersReducedMotion: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current || prefersReducedMotion) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Magnetic pull limits (4-7px)
    x.set(distanceX * 0.15);
    y.set(distanceY * 0.15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? {} : { x: springX, y: springY }}
      variants={{
        hidden: { scale: 0.90, y: 30, opacity: 0 },
        visible: { scale: 1, y: 0, opacity: 1, transition: { type: "spring", stiffness: 200, damping: 20 } }
      }}
      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-[#FF7A1A] rounded-lg hover:bg-[#FF7A1A]/90 transition-colors shadow-xl hover:shadow-[0_10px_30px_rgba(255,107,0,0.3)]"
    >
      <motion.span style={prefersReducedMotion ? {} : { x: useTransform(springX, v => v * 0.5), y: useTransform(springY, v => v * 0.5) }}>
        {children}
      </motion.span>
    </motion.a>
  );
}

export function Contact() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const sectionScale = useTransform(scrollYProgress, [0, 0.4], [0.94, 1]);
  const sectionY = useTransform(scrollYProgress, [0, 0.4], [100, 0]);

  return (
    <section ref={sectionRef} id="contato" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative background elements - Intense Orange Glow */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(circle,_rgba(255,107,0,0.14),_transparent_65%)] rounded-full pointer-events-none dark:opacity-100 opacity-60" 
      />
      
      <motion.div 
        style={prefersReducedMotion ? {} : { scale: sectionScale, y: sectionY }}
        className="container-custom relative z-10 max-w-4xl text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 100, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="bg-card/80 backdrop-blur-xl border border-border p-8 md:p-16 rounded-[32px] shadow-2xl shadow-primary/5 relative overflow-hidden group"
        >
          {/* Subtle inner glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FF7A1A]/5 to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            <motion.span 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-block py-1 px-3 rounded-full bg-background-secondary border border-border text-sm font-medium mb-8"
            >
              Vamos trabalhar juntos?
            </motion.span>
            
            {/* Masked reveal for title */}
            <div className="mb-6 overflow-hidden">
              <motion.h2 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight pb-2"
              >
                Tem um projeto <br className="hidden md:block"/> em mente?
              </motion.h2>
            </div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.5 } }
              }}
            >
              <motion.p 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto"
              >
                Estou sempre aberto a novos desafios e parcerias. Se você tem um projeto que precisa de design e desenvolvimento premium, me mande uma mensagem.
              </motion.p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <MagneticButton href={contact.whatsapp} prefersReducedMotion={prefersReducedMotion}>
                  Vamos conversar &rarr;
                </MagneticButton>
                
                <motion.a
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  href={`mailto:${contact.email}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-medium text-foreground bg-background border border-border rounded-lg hover:bg-background-secondary transition-all relative overflow-hidden group/email"
                >
                  <span className="relative z-10 group-hover/email:-translate-y-1 transition-transform duration-300">Enviar E-mail</span>
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover/email:scale-x-100 transition-transform origin-left duration-300" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
