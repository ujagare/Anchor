import React from "react";
import PageHero from "../components/PageHero";
import Gallery from "../components/Gallery";

const GalleryPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Visual Highlights from Live Events"
        subtitle="From wedding celebrations to formal stage moments, explore event snapshots with high crowd engagement."
      />
      <Gallery />
    </>
  );
};

export default GalleryPage;
