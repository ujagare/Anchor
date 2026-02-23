import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Users, FileText, Mic, CheckCircle, Sparkles } from "lucide-react";
import { processSteps } from "../data/mockData";
import { fadeUp, stagger } from "../utils/animations";

const iconMap = {
  Users,
  FileText,
  Mic,
  CheckCircle,
};

const Process = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section
      id="process"
      ref={ref}
      className="py-28 md:py-36 bg-[#0f0f0f] relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(212,165,116,0.5) 1px, transparent 0)",
        backgroundSize: "50px 50px",
      }} />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#d4a574]" />
            <span className="text-[#d4a574] text-xs tracking-[0.3em] uppercase font-inter">
              How I Work
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white">
            My <span className="text-[#d4a574]">Process</span>
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-4 gap-8 relative"
        >
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[15%] right-[15%] h-[1px]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.5, duration: 1.2, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-r from-[#d4a574]/40 via-[#d4a574]/20 to-[#d4a574]/40 origin-left"
            />
          </div>

          {processSteps.map((step, i) => {
            const Icon = iconMap[step.icon];
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                className="relative text-center group"
              >
                {/* Icon circle */}
                <div className="relative z-10 w-24 h-24 mx-auto mb-8">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="w-full h-full rounded-full bg-[#0a0a0a] border-2 border-[#d4a574]/25 flex items-center justify-center group-hover:border-[#d4a574]/60 transition-colors duration-500 relative"
                  >
                    <Icon size={30} className="text-[#d4a574]" />
                    {/* Step number badge */}
                    <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#d4a574] text-[#0a0a0a] text-[11px] font-inter font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </motion.div>
                </div>

                <h3 className="text-lg font-playfair font-semibold text-white mb-3 group-hover:text-[#d4a574] transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-sm text-white/40 font-inter leading-relaxed max-w-[220px] mx-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;



