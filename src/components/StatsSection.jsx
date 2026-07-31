import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Monitor, Wifi, RefreshCw, Users } from "lucide-react";

const pills = [
  { label: "Desde cualquier dispositivo", icon: <Monitor className="w-3.5 h-3.5" /> },
  { label: "Sin instalación", icon: <Wifi className="w-3.5 h-3.5" /> },
  { label: "Actualizaciones automáticas", icon: <RefreshCw className="w-3.5 h-3.5" /> },
  { label: "Multi-usuario por gimnasio", icon: <Users className="w-3.5 h-3.5" /> },
];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-20 bg-[#1c1c1c]">
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

      <div ref={ref} className="max-w-4xl mx-auto px-6 lg:px-8 text-center">

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[#a1a1aa] text-base font-light mb-8"
        >
          Disponible siempre, desde cualquier lugar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {pills.map((pill, i) => (
            <motion.div
              key={pill.label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#242424]/60 border border-white/8 text-[#a1a1aa] text-xs font-medium"
            >
              <span className="text-[#2d5f43]">{pill.icon}</span>
              {pill.label}
            </motion.div>
          ))}
        </motion.div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
