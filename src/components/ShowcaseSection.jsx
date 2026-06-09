import { motion } from "framer-motion";
import { CheckCircle2, Users, Bell, BarChart3 } from "lucide-react";
import contentIdeas from "../assets/img/content_ideas.webp";

const capabilities = [
  {
    title: "Control de Usuarios",
    icon: <Users className="w-4 h-4 text-[#2d5f43]" />
  },
  {
    title: "Seguimiento de Membresías",
    icon: <CheckCircle2 className="w-4 h-4 text-[#2d5f43]" />
  },
  {
    title: "Recordatorios Automáticos",
    icon: <Bell className="w-4 h-4 text-[#2d5f43]" />
  },
  {
    title: "Estadísticas del Negocio",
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
              Posibilidades Ilimitadas <span className="text-white/50">Para Tu Gimnasio</span>
            </h2>
            <p className="text-[#a1a1aa] text-lg font-light leading-relaxed mb-10 max-w-xl">
              Un centro de comando unificado que transforma cada aspecto de la operativa de tu gimnasio en una experiencia inteligente y fluida.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {capabilities.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + (idx * 0.1) }}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-[#242424]/40 border border-white/5 hover:border-[#2d5f43]/30 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-[#1c1c1c]">
                    {item.icon}
                  </div>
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
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40">
              <div className="absolute inset-0 bg-linear-to-tr from-[#2d5f43]/20 to-transparent mix-blend-overlay z-10" />
              <img 
                src={contentIdeas?.src || contentIdeas} 
                alt="ChacuGym Platform Interface" 
                className="w-full h-auto object-cover scale-[1.02] hover:scale-105 transition-transform duration-1000"
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#2d5f43]/10 blur-3xl rounded-full -z-10 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
