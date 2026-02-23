import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Heart, Building2, ArrowRight, Sparkles } from "lucide-react";
import { familyEvents, corporateEvents } from "../data/mockData";
import { fadeUp, stagger } from "../utils/animations";

const ServiceCard = ({ icon: Icon, title, items, accentColor, delay }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
      className="relative group"
    >
      <div className="relative p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:border-[#d4a574]/25 transition-all duration-700 overflow-hidden h-full">
        {/* Hover gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#d4a574]/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <div className="relative z-10">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8"
            style={{ background: `${accentColor}15` }}
          >
            <Icon size={26} style={{ color: accentColor }} />
          </div>

          <h3 className="text-2xl md:text-3xl font-playfair font-bold text-white mb-8">
            {title}
          </h3>

          <motion.ul
            variants={stagger}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-4"
          >
            {items.map((item, i) => (
              <motion.li
                key={i}
                variants={fadeUp}
                className="flex items-center gap-3 text-white/55 font-inter text-[15px] group/item hover:text-white/80 transition-colors duration-300 cursor-default"
              >
                <ArrowRight
                  size={14}
                  className="text-[#d4a574] flex-shrink-0 group-hover/item:translate-x-1 transition-transform duration-300"
                />
                <span>{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" ref={ref} className="py-28 md:py-36 bg-[#0a0a0a] relative">
      {/* Subtle top border glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#d4a574]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#d4a574]" />
            <span className="text-[#d4a574] text-xs tracking-[0.3em] uppercase font-inter">
              What I Do
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white">
            Services I <span className="text-[#d4a574]">Offer</span>
          </h2>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <ServiceCard
            icon={Heart}
            title="Family & Social Events"
            items={familyEvents}
            accentColor="#c9788e"
            delay={0}
          />
          <ServiceCard
            icon={Building2}
            title="Corporate & Formal Events"
            items={corporateEvents}
            accentColor="#d4a574"
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;



