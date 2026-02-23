import React from "react";
import { Link } from "react-router-dom";
import { CalendarClock, Mic2, Sparkles, Workflow } from "lucide-react";
import Reveal from "../components/Reveal";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Process from "../components/Process";
import Gallery from "../components/Gallery";
import Videos from "../components/Videos";
import Testimonials from "../components/Testimonials";

const quickPages = [
  { title: "Services", to: "/services", desc: "Wedding, corporate, and social hosting formats." },
  { title: "Locations", to: "/locations", desc: "Mumbai and Navi Mumbai focused event coverage." },
  { title: "Portfolio", to: "/portfolio", desc: "Photo, video, and testimonial proof in one place." },
  { title: "Blog", to: "/blog", desc: "Planning guides for high-impact event experiences." },
];

const valuePoints = [
  {
    icon: Mic2,
    title: "Audience-First Hosting",
    text: "Every segment is designed to keep guest attention active and emotional momentum high.",
  },
  {
    icon: Workflow,
    title: "Structured Event Flow",
    text: "Clear cues, transitions, and show-flow planning reduce dead time and confusion.",
  },
  {
    icon: CalendarClock,
    title: "Reliable Execution",
    text: "From entry to closing, each stage moment is managed with punctual, polished delivery.",
  },
  {
    icon: Sparkles,
    title: "Premium Stage Presence",
    text: "Confident bilingual delivery with graceful tone for both family and formal audiences.",
  },
];

const HomePage = () => {
  return (
    <>
      <Hero />

      <section className="py-20 page-shell">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickPages.map((item) => (
                <Link key={item.to} to={item.to} className="card-lux p-5 hover:border-[#d4a574]/40 transition-colors">
                  <p className="text-white text-lg font-playfair">{item.title}</p>
                  <p className="text-white/60 text-sm mt-2 font-inter leading-relaxed">{item.desc}</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 page-shell">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <p className="text-[#d4a574] text-xs uppercase tracking-[0.3em] font-inter mb-4">Why Choose</p>
              <h2 className="text-4xl md:text-5xl font-playfair text-white">Stage Hosting That Feels Premium and Controlled</h2>
              <p className="text-white/60 text-sm md:text-base font-inter mt-5 leading-relaxed">
                This portfolio is built for clients who want more than a host. It is for events that need strong scripting, timely transitions,
                confident audience control, and memorable energy from opening to closing.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {valuePoints.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <article className="card-lux p-5 h-full">
                    <div className="w-10 h-10 rounded-full bg-[#d4a574]/10 border border-[#d4a574]/30 flex items-center justify-center mb-4">
                      <Icon size={18} className="text-[#d4a574]" />
                    </div>
                    <h3 className="text-white font-playfair text-xl">{item.title}</h3>
                    <p className="text-white/60 text-sm font-inter mt-2 leading-relaxed">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <About />
      <Services />
      <Process />
      <Gallery />
      <Videos />
      <Testimonials />
    </>
  );
};

export default HomePage;
