import { motion } from "framer-motion";
import card1 from "../assets/img/card1.webp";
import card2 from "../assets/img/card2.webp";
import card3 from "../assets/img/card3.webp";

const features = [
  {
    id: 1,
    title: "Gestión de Socios",
    description: "Rastrea miembros, planes, asistencia y progreso con precisión y elegancia.",
    image: card1,
    icon: (
      <svg className="w-5 h-5 text-[#2d5f43]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Pagos y Membresías",
    description: "Administra suscripciones, renovaciones y el historial de pagos sin problemas.",
    image: card2,
    icon: (
      <svg className="w-5 h-5 text-[#2d5f43]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Analíticas y Reportes",
    description: "Visualiza el rendimiento del gimnasio con información clave en tiempo real.",
    image: card3,
    icon: (
      <svg className="w-5 h-5 text-[#2d5f43]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  }
];

export default function FeaturesSection() {
  return (
    <section id="características" className="relative py-24 sm:py-32 bg-[#1c1c1c]">
      <div className="absolute top-0 left-0 right-0 h-48 bg-linear-to-b from-[#1c1c1c]/0 via-[#1c1c1c]/80 to-[#1c1c1c] pointer-events-none -mt-48 z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#2d5f43] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
              Capacidades
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6 uppercase">
              Diseñado Para La <br className="hidden md:block" /> Excelencia
            </h2>
            <p className="text-[#a1a1aa] text-lg font-light leading-relaxed">
              Cada función está pensada con precisión milimétrica para los negocios fitness más exigentes del mundo.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative rounded-3xl bg-[#111111]/80 border border-white/5 overflow-hidden hover:border-[#2d5f43]/30 transition-all duration-500 shadow-xl shadow-black/20"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-t from-[#111111]/90 via-[#111111]/40 to-transparent z-10" />
                <img 
                  src={feature.image?.src || feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="300"
                />
                <div className="absolute top-6 left-6 z-20 w-10 h-10 rounded-xl bg-[#1c1c1c]/80 border border-white/10 flex items-center justify-center backdrop-blur-md shadow-lg shadow-black/50">
                  {feature.icon}
                </div>
              </div>
              
              <div className="p-8 pt-0 relative z-20">
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-[#a1a1aa] text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
