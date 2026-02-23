import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Sparkles, Star } from "lucide-react";
import { aboutImage } from "../data/mockData";
import { fadeUp, fadeLeft, fadeRight } from "../utils/animations";

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 md:py-36 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#d4a574]/[0.03] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-[#c9788e]/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-lg mx-auto lg:mx-0">
              <img
                src={aboutImage}
                alt="Anchor Megha Kedia at event"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 via-transparent to-transparent" />
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-[#d4a574]/20 rounded-3xl hidden lg:block" />
            <div className="absolute -top-6 -left-6 w-20 h-20 border-2 border-[#d4a574]/15 rounded-full hidden lg:block" />

            {/* Experience badge */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-8 -right-4 bg-[#141414]/95 backdrop-blur-xl border border-[#d4a574]/25 rounded-2xl p-4 hidden lg:flex items-center gap-3 shadow-xl"
            >
              <div className="w-10 h-10 rounded-full bg-[#d4a574]/10 flex items-center justify-center">
                <Star size={18} className="text-[#d4a574]" />
              </div>
              <div>
                <p className="text-white font-playfair font-bold text-sm">Top Rated</p>
                <p className="text-white/40 font-inter text-[10px]">Event Host</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="text-[#d4a574]" size={18} />
              <span className="text-[#d4a574] text-xs tracking-[0.3em] uppercase font-inter">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-playfair font-bold text-white mb-8 leading-tight">
              Get Your Events
              <br />
              <span className="text-[#d4a574]">Done Right!</span>
            </h2>

            <p className="text-white/55 font-inter leading-[1.85] mb-6 text-[15px]">
              With a passion for transforming events into unforgettable experiences,
              my dynamic personality is the shining star your event deserves. I'm a
              dynamic storyteller, a charismatic host, and an embodiment of grace
              and professionalism.
            </p>

            <p className="text-white/40 font-inter leading-[1.85] mb-10 text-[15px]">
              With 100+ event experience, I have graced a wide array of events,
              from wedding events and birthday parties to corporate events and
              product launches to parties and cultural extravaganzas.
            </p>

            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { num: "100+", label: "Events" },
                { num: "50+", label: "Corporate" },
                { num: "15+", label: "Cities" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.15, duration: 0.6 }}
                  className="text-center p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-[#d4a574]/20 transition-colors duration-500"
                >
                  <p className="text-2xl md:text-3xl font-playfair font-bold text-[#d4a574]">
                    {stat.num}
                  </p>
                  <p className="text-[11px] text-white/35 font-inter mt-1.5 tracking-wider uppercase">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;



