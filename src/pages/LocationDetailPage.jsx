import React from "react";
import { Navigate, useParams } from "react-router-dom";
import { BadgeCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { locationPages } from "../data/mockData";

const LocationDetailPage = () => {
  const { slug } = useParams();
  const location = locationPages.find((item) => item.slug === slug);

  if (!location) {
    return <Navigate to="/locations" replace />;
  }

  return (
    <>
      <PageHero eyebrow="Location Detail" title={location.title} subtitle={location.description} />

      <section className="pb-24 page-shell">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.3fr_1fr] gap-8">
          <Reveal>
            <img src={location.image} alt={location.city} className="w-full rounded-3xl object-cover border border-white/10" loading="lazy" />
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card-lux p-6">
              <h2 className="text-2xl font-playfair text-white mb-4">Venue Coverage</h2>
              <ul className="space-y-3 text-white/70 text-sm font-inter">
                {location.venueTypes.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <BadgeCheck size={15} className="text-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default LocationDetailPage;



