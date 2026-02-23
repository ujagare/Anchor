import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Quote, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { testimonials } from "../data/mockData";
import { fadeUp } from "../utils/animations";

const Testimonials = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-28 md:py-36 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#d4a574]/[0.03] blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#d4a574]" />
            <span className="text-[#d4a574] text-xs tracking-[0.3em] uppercase font-inter">
              Testimonials
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white">
            What Clients <span className="text-[#d4a574]">Say</span>
          </h2>
        </motion.div>

        <div className="relative min-h-[280px] flex items-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-center w-full"
            >
              <Quote size={44} className="text-[#d4a574]/20 mx-auto mb-8" />
              <p className="text-lg md:text-xl text-white/60 font-inter leading-[1.9] mb-8 italic max-w-2xl mx-auto">
                "{testimonials[current].text}"
              </p>
              <div>
                <p className="text-[#d4a574] font-playfair font-semibold text-lg">
                  {testimonials[current].name}
                </p>
                <p className="text-white/35 font-inter text-sm mt-1.5">
                  {testimonials[current].event}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-6 mt-12">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/35 hover:border-[#d4a574]/50 hover:text-[#d4a574] transition-all duration-300"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`h-2 rounded-full transition-all duration-400 ${
                  i === current
                    ? "w-8 bg-[#d4a574]"
                    : "w-2 bg-white/15 hover:bg-white/25"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/35 hover:border-[#d4a574]/50 hover:text-[#d4a574] transition-all duration-300"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;



