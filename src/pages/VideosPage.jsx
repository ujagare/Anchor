import React from "react";
import PageHero from "../components/PageHero";
import Videos from "../components/Videos";

const VideosPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Videos"
        title="Watch Full Hosting Energy in Motion"
        subtitle="Showreel clips and event videos to evaluate delivery style, scripting tone, and audience control."
      />
      <Videos />
    </>
  );
};

export default VideosPage;
