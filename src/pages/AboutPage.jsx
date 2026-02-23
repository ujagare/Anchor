import React from "react";
import { Award, Globe, MessageSquare, Timer } from "lucide-react";
import PageHero from "../components/PageHero";
import About from "../components/About";
import Reveal from "../components/Reveal";
import { achievements } from "../data/mockData";

const pillars = [
  {
    icon: Timer,
    title: "Timeline Discipline",
    text: "Events run better when each segment has exact cueing. Planning and stage flow are designed to minimize idle gaps.",
  },
  {
    icon: MessageSquare,
    title: "Context-Aware Language",
    text: "Tone is adapted to event type: warm and celebratory for family events, polished and concise for corporate stages.",
  },
  {
    icon: Globe,
    title: "Bilingual Comfort",
    text: "Natural switches between Hindi and English improve audience inclusion across mixed age and profile groups.",
  },
  {
    icon: Award,
    title: "Professional Reliability",
    text: "Pre-event prep, on-ground coordination, and confident stage handling ensure consistency under live conditions.",
  },
];

const AboutPage = () => {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Stage Presence Built on Structure and Energy"
        subtitle="With 100+ hosted events, the focus is always clear flow, audience engagement, and premium execution."
      />

      <About />

      <section className="pb-24 page-shell">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="max-w-3xl mb-8">
              <h2 className="text-4xl font-playfair text-white">Core Hosting Philosophy</h2>
              <p className="text-white/60 font-inter text-sm md:text-base mt-4 leading-relaxed">
                Hosting is not only about speaking on stage. It is about designing the emotional curve of an event. The objective is to keep guests
                connected, maintain flow, and ensure that every important moment lands with clarity and impact.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-4 mb-10">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <article className="card-lux p-6 h-full">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full bg-[#d4a574]/10 border border-[#d4a574]/30 flex items-center justify-center">
                        <Icon size={16} className="text-[#d4a574]" />
                      </div>
                      <h3 className="text-xl text-white font-playfair">{item.title}</h3>
                    </div>
                    <p className="text-white/60 text-sm font-inter leading-relaxed">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {achievements.map((item, idx) => (
              <Reveal key={item.title} delay={0.08 + idx * 0.06}>
                <article className="card-lux p-6 h-full">
                  <h3 className="text-2xl text-[#d4a574] font-playfair">{item.title}</h3>
                  <p className="text-white/60 text-sm font-inter mt-2 leading-relaxed">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
