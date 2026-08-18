"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const skills = [
  { title: "Web Design", description: "Interfaces modernas e focadas em resultados." },
  { title: "Front-end", description: "Código limpo, responsivo e performático." },
  { title: "UI/UX", description: "Experiências intuitivas para o usuário final." },
  { title: "WordPress", description: "Desenvolvimento de temas e sites institucionais." },
];

export function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax layers
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // Exit transition towards Projects
  const sectionOpacity = useTransform(scrollYProgress, [0.7, 1], [1, 0.3]);
  const sectionScale = useTransform(scrollYProgress, [0.7, 1], [1, 0.95]);

  return (
    <section ref={containerRef} id="sobre" className="section-padding bg-background relative overflow-hidden">
      {/* Subtle parallax background glow */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute top-0 inset-x-0 h-[800px] bg-[radial-gradient(ellipse_at_center,_rgba(255,107,0,0.03)_0%,_transparent_70%)] pointer-events-none" 
      />

      <motion.div 
        style={{ opacity: sectionOpacity, scale: sectionScale }}
        className="container-custom relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Header/Title */}
          <motion.div 
            style={{ y: textY }}
            className="lg:col-span-5"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
            >
              Sobre mim
            </motion.h2>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15, delayChildren: 0.2 }
                }
              }}
            >
              <motion.p 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } }
                }}
                className="text-lg text-text-secondary leading-relaxed mb-4"
              >
                Sou um desenvolvedor front-end e web designer focado em criar 
                experiências digitais que unem estética premium e alta performance. 
              </motion.p>
              <motion.p 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } }
                }}
                className="text-lg text-text-secondary leading-relaxed"
              >
                Trabalho diretamente na interseção entre design e desenvolvimento, 
                garantindo que cada detalhe planejado no layout funcione perfeitamente no código.
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Cards Grid */}
          <motion.div 
            style={{ y: cardsY }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 0.3 }
                }
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {skills.map((skill, index) => {
                // Directional entrance logic
                const xOffset = index % 2 === 0 ? -50 : 50;
                const yOffset = index < 2 ? 30 : 60;

                return (
                  <motion.div
                    key={skill.title}
                    variants={{
                      hidden: { opacity: 0, x: xOffset, y: yOffset, scale: 0.96 },
                      visible: { 
                        opacity: 1, 
                        x: 0, 
                        y: 0, 
                        scale: 1,
                        transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } 
                      }
                    }}
                    className="bg-background-secondary p-6 rounded-2xl border border-border hover:border-border/80 transition-colors shadow-sm"
                  >
                    <h3 className="text-xl font-semibold mb-2 text-foreground">{skill.title}</h3>
                    <p className="text-text-secondary text-sm">{skill.description}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
