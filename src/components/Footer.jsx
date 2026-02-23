import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { contactInfo, faqs, socialLinks, whatsappLink } from "../data/mockData";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Locations", to: "/locations" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#06070b] overflow-hidden">
      <div className="absolute top-0 right-12 w-56 h-56 rounded-full bg-[#d4a574]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-12 w-48 h-48 rounded-full bg-[#c9788e]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-14 relative z-10">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-8">
          <div>
            <p className="text-3xl font-playfair font-bold">
              <span className="text-[#d4a574]">M</span>
              <span className="text-white">K</span>
            </p>
            <p className="text-white/60 text-sm mt-4 font-inter max-w-md leading-relaxed">
              Premium emcee and anchor services for weddings, social celebrations, and corporate events. Designed for high engagement, clear flow, and memorable audience moments.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-5 px-5 py-2.5 border border-[#d4a574]/60 text-[#d4a574] rounded-full text-sm hover:bg-[#d4a574] hover:text-black transition-all"
            >
              Check Availability
            </a>
          </div>

          <div>
            <p className="text-white text-sm uppercase tracking-wider mb-4 font-inter">Explore</p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-3">
              {footerLinks.map((link) => (
                <Link key={link.to} to={link.to} className="text-white/65 hover:text-[#d4a574] text-sm font-inter transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white text-sm uppercase tracking-wider mb-4 font-inter">Contact</p>
            <div className="space-y-3 text-sm font-inter text-white/70">
              <p className="flex items-start gap-2"><Phone size={14} className="text-[#d4a574] mt-1" /> {contactInfo.phone}</p>
              <p className="flex items-start gap-2"><Mail size={14} className="text-[#d4a574] mt-1" /> {contactInfo.email}</p>
              <p className="flex items-start gap-2"><MapPin size={14} className="text-[#d4a574] mt-1" /> {contactInfo.primaryCity}</p>
            </div>
            <div className="flex items-center gap-3 mt-5">
              <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-[#d4a574]/40 transition-colors"><Youtube size={16} /></a>
              {socialLinks.instagram !== "#" ? (
                <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-[#d4a574]/40 transition-colors"><Instagram size={16} /></a>
              ) : null}
              {socialLinks.facebook !== "#" ? (
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-[#d4a574]/40 transition-colors"><Facebook size={16} /></a>
              ) : null}
            </div>
          </div>

          <div>
            <p className="text-white text-sm uppercase tracking-wider mb-4 font-inter">Quick FAQ</p>
            <div className="space-y-3">
              {faqs.slice(0, 2).map((item) => (
                <div key={item.question} className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-white text-xs font-inter leading-relaxed">{item.question}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs text-white/40 font-inter">
          <p>Copyright 2026 Megha Kedia. All rights reserved.</p>
          <p>Built for smooth performance and premium stage-first branding.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
