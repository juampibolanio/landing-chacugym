import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import hero_image from "../assets/img/hero_image.webp";
import logoGraphic from "../assets/img/logo_sin_chacu.webp";
import { useState } from "react";
import ContactModal from "./ContactModal";

export default function HeroSection() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">


        <div className="absolute inset-0">
          <img
            src={hero_image?.src || hero_image}
            alt="Premium modern gym interior with dramatic lighting"
            className="w-full h-full object-cover opacity-30"
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            width="1920"
            height="1080"
          />
          <div className="absolute inset-0 bg-linear-to-b from-[#1c1c1c]/60 via-[#1c1c1c]/40 to-[#1c1c1c]" />
          <div className="absolute inset-0 bg-linear-to-r from-[#1c1c1c]/80 via-transparent to-[#1c1c1c]/80" />
        </div>


        <div
          className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full bg-[#2d5f43]/12 blur-[100px] pointer-events-none animate-float-slow"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute bottom-[20%] right-[8%] w-96 h-96 rounded-full bg-[#2d5f43]/8 blur-[120px] pointer-events-none animate-float-slower"
          style={{ animationDelay: "-4s" }}
        />
        <div
          className="absolute top-[50%] left-[55%] w-48 h-48 rounded-full bg-[#2d5f43]/6 blur-[80px] pointer-events-none animate-float-slow"
          style={{ animationDelay: "-7s" }}
        />


        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center pt-32 pb-24">


          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mb-10 flex justify-center relative"
          >
            <div className="relative flex items-center justify-center p-5 md:p-6 bg-linear-to-b from-[#1c1c1c]/40 to-[#111111]/40 backdrop-blur-md border border-[#2d5f43]/20 rounded-full animate-breathe">
              <div className="absolute inset-0 rounded-full bg-[#2d5f43]/5 blur-sm" />

              <div className="absolute inset-0 rounded-full border border-[#2d5f43]/30"
                style={{ animation: "pulse-ring 2.5s ease-out infinite" }} />
              <img
                src={logoGraphic?.src || logoGraphic}
                alt="ChacuGym Graphic"
                className="relative z-10 w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-lg"
                loading="eager"
                width="128"
                height="128"
              />
            </div>
          </motion.div>


          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold tracking-tighter text-white leading-none"
            style={{ fontSize: "clamp(2.8rem, 6vw, 6.5rem)" }}
          >
            EL FUTURO DE LA
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-white/90 to-[#a1a1aa]">
              GESTIÓN DE
            </span>
            <br />
            GIMNASIOS
          </motion.h1>


          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 text-[#a1a1aa] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light"
          >
            Gestioná socios, registros de pago, membresías y reportes de tu
            gimnasio desde una única plataforma. Simple, rápido y sin papeles.
          </motion.p>


          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-12 flex flex-col items-center justify-center gap-4"
          >
            <motion.button
              onClick={() => setIsContactOpen(true)}
              whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(45,95,67,0.4)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="group relative inline-flex items-center justify-center gap-2 px-8 h-14 bg-[#2d5f43] hover:bg-[#244f36] text-white font-medium rounded-xl transition-colors duration-300 shadow-lg shadow-[#2d5f43]/20 cursor-pointer"
            >
              Reclamar cupo
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
              <span className="absolute inset-0 rounded-xl border border-[#2d5f43]/50 animate-pulse opacity-50" />
            </motion.button>
            
            <p className="mt-2 text-sm text-[#a1a1aa] font-medium tracking-wide">
              🔥 Por lanzamiento: Solo habilitaremos 5 gimnasios con configuración inicial bonificada y 30 días gratis.
            </p>
          </motion.div>


          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 1.2 }}
            className="mt-24 h-px bg-linear-to-r from-transparent via-[#27272a] to-transparent"
          />
        </div>
      </section>

      <AnimatePresence>
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </AnimatePresence>
    </>
  );
}
