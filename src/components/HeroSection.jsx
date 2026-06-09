import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import hero_image from "../assets/img/hero_image.webp";
import logoGraphic from "../assets/img/logo_sin_chacu.webp";

export default function HeroSection() {
  return (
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
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 flex justify-center relative"
        >
          <div className="relative flex items-center justify-center p-5 md:p-6 bg-linear-to-b from-[#1c1c1c]/40 to-[#111111]/40 backdrop-blur-md border border-[#2d5f43]/20 rounded-full shadow-[0_0_30px_rgba(45,95,67,0.15)]">
            <div className="absolute inset-0 rounded-full bg-[#2d5f43]/5 blur-sm" />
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
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold tracking-tighter text-white leading-none"
          style={{ fontSize: "clamp(2.5rem, 6vw, 6.5rem)" }}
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
          Gestiona socios, pagos y analíticas de tu
          negocio desde una única plataforma.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#cta"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-[#2d5f43] hover:bg-[#244f36] text-white font-medium rounded-xl transition-all duration-300 shadow-lg shadow-[#2d5f43]/20 hover:shadow-[#2d5f43]/30"
          >
            Solicitar Demo
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
            <span className="absolute inset-0 rounded-xl border border-[#2d5f43]/50 animate-pulse opacity-50" />
          </a>
          <a
            href="#showcase"
            aria-label="Ver video de la plataforma"
            className="inline-flex items-center gap-3 px-8 py-4 text-white/80 hover:text-white font-medium transition-colors duration-300"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[#27272a] bg-[#242424]/60 backdrop-blur-sm">
              <Play size={14} className="ml-0.5" />
            </span>
            Ver Preview
          </a>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="mt-24 h-px bg-linear-to-r from-transparent via-[#27272a] to-transparent"
        />
      </div>
    </section>
  );
}
