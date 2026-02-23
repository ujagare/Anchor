import React from "react";
import { motion } from "framer-motion";

const PageHero = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="relative overflow-hidden py-24 md:py-28 page-shell">
      <div className="ambient-blob ambient-blob-a" />
      <div className="ambient-blob ambient-blob-b" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[11px] uppercase tracking-[0.35em] text-[var(--accent)] font-inter mb-4"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="text-4xl md:text-6xl font-playfair font-bold text-white leading-tight max-w-4xl"
        >
          {title}
        </motion.h1>
        {subtitle ? (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="text-white/60 mt-5 max-w-2xl font-inter leading-relaxed"
          >
            {subtitle}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
};

export default PageHero;



