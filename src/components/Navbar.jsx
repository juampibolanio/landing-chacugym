import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ContactModal from "./ContactModal";

const navLinks = [
  { label: "Características", href: "#características" },
  { label: "Plataforma", href: "#galería" },
  { label: "Beneficios", href: "#beneficios" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#1c1c1c]/80 backdrop-blur-xl border-b border-[#27272a]/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="/" aria-label="Volver al inicio" className="flex items-center gap-3">
              <span className="text-white font-bold text-2xl tracking-tight">
                CHACU<span className="text-[#2d5f43]">GYM</span>
              </span>
            </a>

            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[#a1a1aa] text-sm font-medium hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => setIsContactOpen(true)}
                className="text-sm font-medium text-white bg-[#2d5f43] hover:bg-[#244f36] px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-[#2d5f43]/20 hover:shadow-[#2d5f43]/40"
              >
                Solicitar Demo
              </button>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#1c1c1c]/95 backdrop-blur-xl pt-24 px-6"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-light text-white/80 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-6 border-t border-[#27272a]">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setIsContactOpen(true);
                  }}
                  className="block w-full text-center text-sm font-medium text-white bg-[#2d5f43] hover:bg-[#244f36] px-5 py-3 rounded-lg transition-all"
                >
                  Solicitar Demo
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </AnimatePresence>
    </>
  );
}
