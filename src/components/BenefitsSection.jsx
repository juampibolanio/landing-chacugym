import { motion } from "framer-motion";
import { Zap, Heart, FileText, Wallet, Calendar, TrendingUp } from "lucide-react";

const benefits = [
  {
    id: 1,
    title: "Administración Rápida",
    description: "Automatiza tareas repetitivas y enfócate en hacer crecer tu negocio.",
    icon: <Zap className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 2,
    title: "Mayor Retención",
    description: "Mantén a tus socios comprometidos con seguimiento inteligente y comunicación constante.",
    icon: <Heart className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 3,
    title: "Cero Papel",
    description: "Digitaliza tu gimnasio por completo. Elimina procesos manuales y el desorden de archivos.",
    icon: <FileText className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 4,
    title: "Control de Pagos",
    description: "Visibilidad total sobre todas las transacciones, suscripciones y renovaciones activas.",
    icon: <Wallet className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 5,
    title: "Soporte técnico los 7 días de la semana",
    description: "Estamos a tu disposición para resolver cualquier duda o problema que tengas.",
    icon: <Calendar className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 6,
    title: "Analíticas en Tiempo Real",
    description: "Información procesable y estadísticas clave que impulsan decisiones más inteligentes.",
    icon: <TrendingUp className="w-5 h-5 text-[#2d5f43]" />
  }
];

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="py-24 sm:py-32 bg-[#1c1c1c]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#2d5f43] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
              Ventajas
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter uppercase">
              ¿Por qué ChacuGym?
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-transparent border border-white/5 hover:bg-[#242424]/40 hover:border-[#2d5f43]/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#242424] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-[#a1a1aa] text-sm leading-relaxed font-light">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
