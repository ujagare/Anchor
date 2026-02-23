import React, { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const LocationsPage = lazy(() => import("./pages/LocationsPage"));
const LocationDetailPage = lazy(() => import("./pages/LocationDetailPage"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const VideosPage = lazy(() => import("./pages/VideosPage"));
const TestimonialsPage = lazy(() => import("./pages/TestimonialsPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

const RouteFallback = () => (
  <div className="max-w-7xl mx-auto px-6 py-20 text-white/60 font-inter">Loading...</div>
);

const App = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="locations" element={<LocationsPage />} />
          <Route path="locations/:slug" element={<LocationDetailPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="videos" element={<VideosPage />} />
          <Route path="testimonials" element={<TestimonialsPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogDetailPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default App;



