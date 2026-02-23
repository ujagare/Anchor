import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { whatsappLink } from "../data/mockData";

const navLinks = [
  { name: "Home", to: "/", end: true },
  { name: "About", to: "/about" },
  { name: "Services", to: "/services" },
  { name: "Locations", to: "/locations" },
  { name: "Portfolio", to: "/portfolio" },
  { name: "Blog", to: "/blog" },
  { name: "Contact", to: "/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-[2px] z-[60]">
        <motion.div className="h-full bg-gradient-to-r from-[#d4a574] to-[#c9788e]" style={{ width: `${scrollProgress}%` }} />
      </div>

      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-[#0a0a0a]/88 backdrop-blur-2xl border-b border-white/5 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="relative group">
            <div className="flex items-center gap-1">
              <span className="text-3xl font-playfair font-bold">
                <span className="text-[#d4a574]">M</span>
                <span className="text-white">K</span>
              </span>
              <span className="hidden sm:block text-[10px] text-white/30 font-inter tracking-[0.15em] uppercase ml-2 border-l border-white/10 pl-2">
                Anchor
              </span>
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative text-[13px] transition-colors duration-300 font-inter tracking-wide ${
                    isActive ? "text-[#d4a574]" : "text-white/65 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="hidden xl:block">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-[#d4a574]/60 text-[#d4a574] text-[13px] rounded-full hover:bg-[#d4a574] hover:text-[#0a0a0a] transition-all duration-300 font-inter tracking-wide"
            >
              Send WhatsApp
            </a>
          </div>

          <button className="xl:hidden text-white p-1" onClick={() => setMobileOpen((prev) => !prev)} aria-label="Toggle navigation">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-[#0a0a0a]/98 backdrop-blur-2xl border-t border-white/5"
            >
              <div className="p-6 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `text-left py-2 text-sm font-inter transition-colors ${
                        isActive ? "text-[#d4a574]" : "text-white/65 hover:text-white"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 px-5 py-2.5 border border-[#d4a574]/60 text-[#d4a574] text-sm rounded-full text-center hover:bg-[#d4a574] hover:text-[#0a0a0a] transition-all duration-300"
                >
                  Send WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
