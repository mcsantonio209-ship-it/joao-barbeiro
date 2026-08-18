"use client";

import { processSteps } from "@/data/siteData";
import { motion } from "framer-motion";

export function Process() {
  return (
    <section className="section-padding bg-foreground text-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <span className="text-5xl font-bold text-background/10 block mb-4 tracking-tighter">
                {step.number}
              </span>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-background/60 text-sm leading-relaxed">
                {step.description}
              </p>
              
              {/* Connector line for desktop */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-16 right-0 h-px bg-background/10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
