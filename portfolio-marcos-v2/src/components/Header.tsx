"use client";

import { useState, useEffect, useRef, MouseEvent as ReactMouseEvent } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { contact } from "@/data/siteData";

const navLinks = [
  { name: "Início", href: "#inicio" },
  { name: "Sobre", href: "#sobre" },
  { name: "Projetos", href: "#projetos" },
  { name: "Serviços", href: "#servicos" },
  { name: "Contato", href: "#contato" },
];

function MagneticButton({ children, href, prefersReducedMotion }: { children: React.ReactNode, href: string, prefersReducedMotion: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!ref.current || prefersReducedMotion) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Magnetic pull limits (4-6px)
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
      whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
      className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-background bg-foreground dark:bg-primary dark:text-white rounded-full transition-colors shadow-md group"
    >
      <motion.span style={prefersReducedMotion ? {} : { x: useTransform(springX, v => v * 0.5), y: useTransform(springY, v => v * 0.5) }} className="flex items-center">
        {children}
        <span className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
      </motion.span>
    </motion.a>
  );
}

export function Header() {
  const [active, setActive] = useState("Início");
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setTheme("dark");
    }

    const handleScroll = () => {
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i] as HTMLElement;
        if (section && section.offsetTop <= scrollPosition) {
          setActive(navLinks[i].name);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      mediaQuery.removeEventListener("change", listener);
    };
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 pointer-events-none">
      <div className="container-custom pointer-events-auto flex items-center justify-between">
        
        {/* Logo Left */}
        <a href="#inicio" className="flex items-center hover:opacity-80 transition-opacity" onClick={() => setActive("Início")}>
          <div className="relative w-10 h-10 md:w-12 md:h-12 group">
            <Image src={theme === "dark" ? "/M b.png" : "/M.png"} alt="Marcos Antônio Logo" fill className="object-contain transition-transform duration-500 group-hover:scale-105" priority />
          </div>
        </a>

        {/* Center Pill Navbar (Desktop) */}
        <nav className="hidden md:flex items-center p-1.5 bg-card border border-border/60 rounded-full shadow-sm backdrop-blur-md relative">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative px-5 py-2 text-sm font-medium transition-colors rounded-full z-10 group ${
                active === link.name ? "text-nav-text" : "text-text-secondary hover:text-foreground"
              }`}
              onClick={() => setActive(link.name)}
            >
              {active === link.name && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 bg-nav-active rounded-full -z-10"
                  transition={prefersReducedMotion ? { duration: 0.2 } : { type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10 block transition-transform group-hover:scale-105">{link.name}</span>
            </a>
          ))}
          
          <div className="w-px h-6 bg-border mx-2"></div>
          
          <button 
            onClick={toggleTheme}
            className="p-2 text-text-secondary hover:text-foreground transition-colors rounded-full relative z-10 hover:bg-background-secondary active:scale-95"
            aria-label={theme === "light" ? "Ativar modo escuro" : "Ativar modo claro"}
          >
            {theme === "light" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:block">
          <MagneticButton href={contact.whatsapp} prefersReducedMotion={prefersReducedMotion}>
            Vamos conversar
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle in Pill */}
        <div className="md:hidden flex items-center bg-card border border-border/60 rounded-full shadow-sm p-1">
          <button 
            onClick={toggleTheme}
            className="p-2.5 text-text-secondary hover:text-foreground transition-colors rounded-full mr-1 active:scale-95"
            aria-label={theme === "light" ? "Ativar modo escuro" : "Ativar modo claro"}
          >
            {theme === "light" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button
            className="p-2.5 text-foreground rounded-full hover:bg-background-secondary transition-colors active:scale-95"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Abrir menu"
          >
            <motion.div initial={false} animate={{ rotate: isOpen ? 90 : 0 }}>
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.div>
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-20 left-4 right-4 bg-card border border-border/60 rounded-3xl shadow-xl p-4 flex flex-col space-y-2 pointer-events-auto origin-top"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-3 text-base font-medium rounded-2xl transition-colors active:scale-[0.98] ${
                  active === link.name ? "bg-nav-active text-nav-text" : "text-text-secondary hover:bg-background-secondary"
                }`}
                onClick={() => {
                  setActive(link.name);
                  setIsOpen(false);
                }}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 pb-1">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center px-6 py-3.5 text-base font-medium text-background bg-foreground dark:bg-primary dark:text-white rounded-2xl hover:bg-foreground/90 dark:hover:bg-primary/90 transition-all shadow-md active:scale-[0.98]"
              >
                Vamos conversar &rarr;
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
