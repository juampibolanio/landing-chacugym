import { motion } from "framer-motion";
import { CheckCircle2, Users, Bell, BarChart3 } from "lucide-react";
import contentIdeas from "../assets/img/content_ideas.webp";

const capabilities = [
  {
    title: "Registro y Control de Socios",
    icon: <Users className="w-4 h-4 text-[#2d5f43]" />
  },
  {
    title: "Seguimiento de Membresías",
    icon: <CheckCircle2 className="w-4 h-4 text-[#2d5f43]" />
  },
  {
    title: "Automatización Diaria de Estados",
    icon: <Bell className="w-4 h-4 text-[#2d5f43]" />
  },
  {
    title: "Ingresos y Reportes del Negocio",
    icon: <BarChart3 className="w-4 h-4 text-[#2d5f43]" />
  }
];

export default function ShowcaseSection() {
  return (
    <section id="galería" className="py-24 sm:py-32 bg-[#1c1c1c] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">


          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full"
          >
            <span className="text-[#2d5f43] text-xs font-bold tracking-[0.2em] uppercase mb-6 block">
              Plataforma
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tighter mb-6 leading-[1.1] uppercase">
              Todo lo que Necesitás <span className="text-white/50">En Un Solo Lugar</span>
            </h2>
            <p className="text-[#a1a1aa] text-lg font-light leading-relaxed mb-10 max-w-xl">
              Gestioná socios, cobros, planes y reportes desde una única pantalla. Sin planillas, sin papeles, sin líos.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {capabilities.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.3 + idx * 0.1 }}
                  whileHover={{ x: 4, borderColor: "rgba(45,95,67,0.4)" }}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-[#242424]/40 border border-white/5 transition-colors duration-200 group cursor-default"
                >
                  <motion.div
                    className="p-2 rounded-xl bg-[#1c1c1c] border border-white/5 group-hover:border-[#2d5f43]/30 group-hover:bg-[#2d5f43]/10 transition-all duration-200 shrink-0"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {item.icon}
                  </motion.div>
                  <span className="text-white/90 text-sm font-medium">
                    {item.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full relative"
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
            >
              <div className="absolute inset-0 bg-linear-to-tr from-[#2d5f43]/20 to-transparent mix-blend-overlay z-10" />
              <img
                src={contentIdeas?.src || contentIdeas}
                alt="ChacuGym Platform Interface"
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
            </motion.div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#2d5f43]/10 blur-3xl rounded-full -z-10 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
