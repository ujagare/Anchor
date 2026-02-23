import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { servicePages, servicePackages } from "../data/mockData";

const ServicesPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Hosting Services Built for Impact"
        subtitle="From wedding sangeet energy to boardroom-grade corporate moderation, each service is structured for audience engagement and smooth event flow."
      />

      <section className="pb-14 page-shell">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicePages.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.08} className="h-full">
              <article className="card-lux h-full flex flex-col overflow-hidden">
                <img src={service.image} alt={service.name} className="h-52 w-full object-cover" loading="lazy" />
                <div className="p-6 flex flex-col gap-4 grow">
                  <h2 className="text-2xl font-playfair text-white">{service.name}</h2>
                  <p className="text-white/60 text-sm leading-relaxed font-inter grow">{service.hook}</p>
                  <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-[var(--accent)] text-sm font-inter">
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-24 page-shell">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="mb-8 max-w-3xl">
              <h2 className="text-4xl text-white font-playfair">Service Packages</h2>
              <p className="text-white/60 text-sm md:text-base font-inter mt-3 leading-relaxed">
                Each package below is a starting framework. Final structure can be customized based on your event timeline,
                venue constraints, audience profile, and engagement goals.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {servicePackages.map((pkg, idx) => (
              <Reveal key={pkg.name} delay={idx * 0.08}>
                <article className="card-lux p-6 h-full">
                  <p className="text-[#d4a574] text-xs uppercase tracking-[0.25em] font-inter mb-2">{pkg.duration}</p>
                  <h3 className="text-2xl text-white font-playfair">{pkg.name}</h3>
                  <p className="text-white/65 text-sm font-inter mt-2 mb-4">Ideal for: {pkg.idealFor}</p>
                  <ul className="space-y-2">
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex gap-2 text-sm text-white/70 font-inter">
                        <CheckCircle2 size={14} className="text-[#d4a574] mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
