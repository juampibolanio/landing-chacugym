import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import ContactModal from "./ContactModal";

export default function CTASection() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
    <section id="demo" className="py-24 sm:py-32 bg-[#1c1c1c] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-[#2d5f43]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-[5rem] font-display font-bold text-white tracking-tighter mb-6 uppercase leading-[1.1]">
            ¿Listo Para <br />
            Transformar <br />
            <span className="text-[#2d5f43]">Tu Gimnasio?</span>
          </h2>
          
          <p className="text-[#a1a1aa] text-lg font-light mb-10 max-w-xl mx-auto">
            Únete a decenas de negocios fitness que ya potencian su operativa con ChacuGym.
          </p>

          <button
            onClick={() => setIsContactOpen(true)}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#2d5f43] hover:bg-[#244f36] text-white font-medium rounded-xl transition-all duration-300 shadow-xl shadow-[#2d5f43]/20 hover:shadow-[#2d5f43]/40"
          >
            Comenzar Hoy
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>

      <AnimatePresence>
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </AnimatePresence>
    </>
  );
}
