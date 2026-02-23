import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { heroImage, whatsappLink } from "../data/mockData";

const FloatingParticle = ({ delay, x, y, size }) => (
  <motion.div
    className="absolute rounded-full bg-[#d4a574]"
    style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
    animate={{
      y: [0, -40, 0],
      opacity: [0.1, 0.5, 0.1],
      scale: [1, 1.5, 1],
    }}
    transition={{
      duration: 4 + Math.random() * 3,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  />
);

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const particles = React.useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 1 + Math.random() * 3,
        delay: Math.random() * 4,
      })),
    []
  );

  const titleWords = ["Anchor", "Megha", "Kedia"];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Ambient glow orbs */}
      <div
        className="absolute top-20 right-20 w-[500px] h-[500px] rounded-full opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #d4a574 0%, transparent 70%)",
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          transition: "transform 0.4s ease-out",
        }}
      />
      <div
        className="absolute bottom-20 left-10 w-[400px] h-[400px] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, #c9788e 0%, transparent 70%)",
          transform: `translate(${-mousePos.x * 0.5}px, ${-mousePos.y * 0.5}px)`,
          transition: "transform 0.4s ease-out",
        }}
      />

      {/* Particles */}
      {particles.map((p) => (
        <FloatingParticle key={p.id} delay={p.delay} x={p.x} y={p.y} size={p.size} />
      ))}

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10 pt-20">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="flex items-center gap-2 mb-8"
          >
            <Sparkles size={16} className="text-[#d4a574]" />
            <span className="text-[#d4a574] text-xs tracking-[0.35em] uppercase font-inter">
              Welcome to My World
            </span>
          </motion.div>

          <div className="mb-6">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-playfair font-bold text-white leading-[1.1]">
              {titleWords.map((word, i) => (
                <span key={i} className="overflow-hidden inline-block mr-4">
                  <motion.span
                    initial={{ y: 120, opacity: 0, rotateX: 40 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    transition={{
                      delay: 0.5 + i * 0.15,
                      duration: 0.9,
                      ease: [0.25, 0.4, 0.25, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="h-[2px] bg-gradient-to-r from-[#d4a574] to-transparent mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="text-xl md:text-2xl font-playfair italic text-white/50 mb-4"
          >
            Transforming Events into Unforgettable Experiences
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
            className="text-[#d4a574]/70 text-base font-inter tracking-widest mb-10"
          >
            Female Anchor &nbsp;|&nbsp; Emcee &nbsp;|&nbsp; Speaker &nbsp;|&nbsp; Host
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-[#d4a574] text-[#0a0a0a] font-inter font-semibold text-sm tracking-wider rounded-full overflow-hidden hover:shadow-lg hover:shadow-[#d4a574]/20 transition-shadow duration-500"
            >
              <span className="relative z-10">Check Availability</span>
              <div className="absolute inset-0 bg-[#e8c9a0] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </a>
            <button
              onClick={() =>
                document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-4 border border-white/15 text-white/80 font-inter text-sm tracking-wider rounded-full hover:border-[#d4a574]/50 hover:text-[#d4a574] transition-all duration-300"
            >
              View Portfolio
            </button>
          </motion.div>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
          className="relative hidden lg:flex justify-center"
        >
          <div className="relative">
            {/* Decorative rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-8 border border-[#d4a574]/10 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-16 border border-[#d4a574]/5 rounded-full border-dashed"
            />

            <div className="relative w-[380px] h-[500px] rounded-[2rem] overflow-hidden border-2 border-[#d4a574]/20">
              <img
                src={heroImage}
                alt="Anchor Megha Kedia"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-[#0a0a0a]/20" />
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-12 bg-[#141414]/90 backdrop-blur-xl border border-[#d4a574]/20 rounded-2xl p-5 shadow-xl"
            >
              <p className="text-3xl font-playfair font-bold text-[#d4a574]">100+</p>
              <p className="text-[11px] text-white/50 font-inter mt-1">Events Hosted</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-2 -right-10 bg-[#141414]/90 backdrop-blur-xl border border-[#d4a574]/20 rounded-2xl p-5 shadow-xl"
            >
              <p className="text-3xl font-playfair font-bold text-[#d4a574]">15+</p>
              <p className="text-[11px] text-white/50 font-inter mt-1">Cities Covered</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.button
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 group"
          onClick={() =>
            document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span className="text-[10px] text-white/30 font-inter tracking-[0.25em] uppercase group-hover:text-white/50 transition-colors">
            Scroll Down
          </span>
          <ChevronDown size={16} className="text-[#d4a574]/60" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;



