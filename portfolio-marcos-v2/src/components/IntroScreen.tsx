"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useAnimation, usePresence, Variants } from "framer-motion";
import Image from "next/image";

interface IntroScreenProps {
  onComplete: () => void;
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const [mounted, setMounted] = useState(false);
  const [isWaitingForScroll, setIsWaitingForScroll] = useState(false);
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  // Lock scroll when mounted
  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const name = "Marcos Antônio";
  const letters = name.split("");

  // Letter variants
  const letterContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.08,
        delayChildren: 0.4 
      }
    }
  };

  const letterItem: Variants = {
    hidden: { opacity: 0, y: -40 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 150, 
        damping: 20 
      } 
    }
  };

  // Intro sequence
  useEffect(() => {
    if (!mounted) return;
    
    const runIntro = async () => {
      // Small initial delay
      await new Promise(r => setTimeout(r, 200));
      
      // Wait for animations to finish before listening to scroll.
      await new Promise(r => setTimeout(r, 2000));
      setIsWaitingForScroll(true);
    };

    runIntro();
  }, [mounted]);

  // Handle scroll detection
  useEffect(() => {
    if (!isWaitingForScroll) return;

    const handleScroll = async (e: WheelEvent | TouchEvent) => {
      setIsWaitingForScroll(false); // prevent multiple triggers
      
      // Animate out
      await controls.start({
        y: "-100vh",
        opacity: 0,
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      });
      
      onComplete();
    };

    window.addEventListener("wheel", handleScroll, { passive: false });
    window.addEventListener("touchmove", handleScroll, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleScroll);
      window.removeEventListener("touchmove", handleScroll);
    };
  }, [isWaitingForScroll, controls, onComplete]);

  if (!mounted) return null;

  return (
    <motion.div
      ref={containerRef}
      initial={{ y: 0, opacity: 1 }}
      animate={controls}
      className="fixed inset-0 z-[9999] bg-[#0B0B0B] flex flex-col items-center justify-center w-full h-screen overflow-hidden"
    >
      <div className="flex items-center gap-6">
        
        {/* Logo M */}
        <motion.div
          initial={{ opacity: 0, scale: 0.90, filter: "blur(8px)", y: 10 }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 1.0, ease: "easeOut", delay: 0.2 }}
          className="relative w-12 h-12 md:w-16 md:h-16"
        >
          <Image 
            src="/M b.png" 
            alt="Logo M" 
            fill 
            className="object-contain object-center" 
            priority
          />
        </motion.div>

        {/* Typography */}
        <motion.div
          variants={letterContainer}
          initial="hidden"
          animate="show"
          className="flex text-white font-medium text-3xl md:text-5xl tracking-tight"
        >
          {letters.map((char, index) => (
            <motion.span
              key={index}
              variants={letterItem}
              className={char === " " ? "w-3 md:w-4" : "inline-block"}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
        
      </div>
    </motion.div>
  );
}
