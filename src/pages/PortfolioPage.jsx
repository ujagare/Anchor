import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Gallery from "../components/Gallery";
import Videos from "../components/Videos";
import Testimonials from "../components/Testimonials";

const checkpoints = [
  "Strong opening and closing stage arcs",
  "Balanced interaction for all age groups",
  "Clear transitions between performances and speeches",
  "Audience retention through planned engagement blocks",
];

const PortfolioPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Proof of Performance"
        subtitle="A unified view of visuals, live hosting footage, and client experiences across event types."
      />

      <section className="pb-8 page-shell">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="card-lux p-6 md:p-8 grid lg:grid-cols-[1.2fr_1fr] gap-6 mb-10">
              <div>
                <h2 className="text-3xl text-white font-playfair">What This Portfolio Demonstrates</h2>
                <p className="text-white/65 font-inter text-sm mt-3 leading-relaxed">
                  These sections are not only visual highlights. They reflect event control, scripting quality, and hosting consistency across different formats and audiences.
                </p>
                <Link to="/contact" className="inline-flex mt-5 items-center gap-2 text-sm font-inter text-[var(--accent)]">
                  Request Custom Plan <ArrowRight size={16} />
                </Link>
              </div>
              <ul className="space-y-2">
                {checkpoints.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-white/70 font-inter">
                    <BadgeCheck size={15} className="text-[#d4a574] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <Gallery />
      <Videos />
      <Testimonials />
    </>
  );
};

export default PortfolioPage;
