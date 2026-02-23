import React from "react";
import { Navigate, useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { servicePages, whatsappLink } from "../data/mockData";

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = servicePages.find((item) => item.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      <PageHero eyebrow="Service Detail" title={service.name} subtitle={service.hook} />

      <section className="pb-24 page-shell">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-start">
          <Reveal>
            <img src={service.image} alt={service.name} className="w-full rounded-3xl border border-white/10 shadow-2xl object-cover max-h-[520px]" loading="lazy" />
          </Reveal>

          <div className="space-y-6">
            <Reveal>
              <div className="card-lux p-6">
                <h3 className="text-2xl text-white font-playfair mb-4">What You Get</h3>
                <ul className="space-y-3 text-white/70 text-sm font-inter">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex gap-3 items-start">
                      <CheckCircle2 size={16} className="text-[var(--accent)] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="card-lux p-6">
                <h3 className="text-2xl text-white font-playfair mb-4">Expected Outcomes</h3>
                <ul className="space-y-3 text-white/70 text-sm font-inter">
                  {service.outcomes.map((item) => (
                    <li key={item} className="flex gap-3 items-start">
                      <CheckCircle2 size={16} className="text-[var(--accent)] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-7 py-3 rounded-full bg-[var(--accent)] text-black font-semibold text-sm font-inter hover:bg-[var(--accent-soft)] transition-colors"
              >
                Check Availability on WhatsApp
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetailPage;



