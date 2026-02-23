import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Sparkles } from "lucide-react";
import { videos } from "../data/mockData";
import { fadeUp } from "../utils/animations";

const Videos = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="videos" ref={ref} className="py-28 md:py-36 bg-[#0f0f0f] relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#d4a574]" />
            <span className="text-[#d4a574] text-xs tracking-[0.3em] uppercase font-inter">
              Showreel
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white">
            Watch Me <span className="text-[#d4a574]">In Action!</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.7 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.05] hover:border-[#d4a574]/25 transition-colors duration-500 shadow-xl shadow-black/20">
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
              <p className="text-white/45 font-inter text-sm mt-5 text-center group-hover:text-white/60 transition-colors">
                {video.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;



