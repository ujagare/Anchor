import React from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { locationPages } from "../data/mockData";

const LocationsPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Serving Premium Events Across Mumbai Region"
        subtitle="Dedicated local hosting support for Mumbai and Navi Mumbai venues with tailored audience tone and format."
      />

      <section className="pb-24 page-shell">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="card-lux p-6 md:p-8 mb-8">
              <h2 className="text-3xl font-playfair text-white">City-Specific Planning Advantage</h2>
              <p className="text-white/65 text-sm md:text-base font-inter mt-3 leading-relaxed max-w-4xl">
                Local venue experience improves event execution quality. Stage entry timing, audience behavior patterns, and production coordination vary by city and venue type.
                These location pages are designed to help you evaluate fit based on your exact event geography.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {locationPages.map((location, idx) => (
              <Reveal key={location.slug} delay={idx * 0.08}>
                <article className="card-lux overflow-hidden">
                  <img src={location.image} alt={location.city} className="h-64 w-full object-cover" loading="lazy" />
                  <div className="p-6">
                    <p className="text-[var(--accent)] text-xs tracking-[0.2em] uppercase font-inter flex items-center gap-2 mb-3">
                      <MapPin size={14} /> {location.city}
                    </p>
                    <h2 className="text-3xl text-white font-playfair mb-3">{location.title}</h2>
                    <p className="text-white/60 text-sm leading-relaxed font-inter mb-5">{location.description}</p>
                    <Link to={`/locations/${location.slug}`} className="text-[var(--accent)] text-sm font-inter">
                      Explore {location.city}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default LocationsPage;
