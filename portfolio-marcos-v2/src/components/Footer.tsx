"use client";

import { personalInfo, contact } from "@/data/siteData";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-secondary border-t border-border relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="container-custom py-16 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10"
      >
        <div className="flex flex-col items-center md:items-start text-center md:text-left group">
          <div className="relative w-8 h-8 mb-4 transition-transform duration-500 group-hover:scale-110">
            <Image src="/M.png" alt="Marcos Antônio Logo" fill className="object-contain dark:invert" />
          </div>
          <h3 className="font-bold text-lg">{personalInfo.name}</h3>
          <p className="text-text-secondary text-sm mt-1">{personalInfo.role}</p>
        </div>
        
        <div className="flex gap-6">
          {[
            { name: "WhatsApp", url: contact.whatsapp },
            { name: "Instagram", url: contact.instagram },
            { name: "E-mail", url: `mailto:${contact.email}` }
          ].map((link) => (
            <a
              key={link.name}
              href={link.url}
              target={link.name !== "E-mail" ? "_blank" : undefined}
              rel={link.name !== "E-mail" ? "noopener noreferrer" : undefined}
              className="text-sm font-medium text-text-secondary hover:text-primary transition-colors flex items-center gap-1 relative group py-1"
            >
              <span className="relative z-10">{link.name}</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </a>
          ))}
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="container-custom pb-8 text-center md:text-left text-text-secondary text-xs"
      >
        <p>&copy; {currentYear} {personalInfo.name}. Todos os direitos reservados.</p>
      </motion.div>
    </footer>
  );
}
