import React from "react";
import PageHero from "../components/PageHero";
import Testimonials from "../components/Testimonials";

const TestimonialsPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What Clients Remember Most"
        subtitle="Real words from wedding families, social organizers, and corporate teams."
      />
      <Testimonials />
    </>
  );
};

export default TestimonialsPage;
