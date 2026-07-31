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
            <a href="/" aria-label="Volver al inicio" className="flex items-center gap-3 group">
              <motion.span
                className="text-white font-bold text-2xl tracking-tight"
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                CHACU<span className="text-[#2d5f43]">GYM</span>
              </motion.span>
            </a>

            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative text-[#a1a1aa] text-sm font-medium hover:text-white transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#2d5f43] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <motion.button
                onClick={() => setIsContactOpen(true)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="text-sm font-medium text-white bg-[#2d5f43] hover:bg-[#244f36] px-5 py-2.5 rounded-xl transition-colors duration-300 shadow-lg shadow-[#2d5f43]/20 hover:shadow-[#2d5f43]/40 cursor-pointer"
              >
                Solicitar Demo
              </motion.button>
            </div>

            <button
              className="md:hidden text-white cursor-pointer"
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
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#1c1c1c]/97 backdrop-blur-xl pt-24 px-6"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                  className="text-2xl font-light text-white/80 hover:text-white transition-colors py-3 border-b border-white/5"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="pt-6"
              >
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setIsContactOpen(true);
                  }}
                  className="block w-full text-center text-sm font-medium text-white bg-[#2d5f43] hover:bg-[#244f36] px-5 py-3.5 rounded-xl transition-all cursor-pointer"
                >
                  Solicitar Demo
                </button>
              </motion.div>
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
