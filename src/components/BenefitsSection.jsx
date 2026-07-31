import { motion } from "framer-motion";
import { Zap, Heart, FileText, Wallet, Calendar, TrendingUp } from "lucide-react";

const benefits = [
  {
    id: 1,
    title: "Administración Automática",
    description: "El sistema actualiza los estados de los socios solo, todos los días. Sin tener que hacer nada, sabés quién venció y quién sigue activo.",
    icon: <Zap className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 2,
    title: "Mayor Retención",
    description: "Visualizá quién tiene la membresía por vencer en los próximos 5 días y contactálos antes de que se vayan.",
    icon: <Heart className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 3,
    title: "Cero Papel",
    description: "Registros, pagos, planes y suscripciones, todo en línea. Nada de planillas ni carpetas.",
    icon: <FileText className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 4,
    title: "Registro de Pagos",
    description: "Anotá el método con que te pagó cada socio: efectivo, débito, crédito, transferencia o Mercado Pago. Todo queda registrado con fecha y detalle.",
    icon: <Wallet className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 5,
    title: "Soporte 7 días a la semana",
    description: "Estamos disponibles todos los días para resolver cualquier duda o problema que tengas.",
    icon: <Calendar className="w-5 h-5 text-[#2d5f43]" />
  },
  {
    id: 6,
    title: "Datos Reales de Tu Negocio",
    description: "Mirá cómo creció tu recaudación mes a mes en el último año y tomá decisiones con información concreta.",
    icon: <TrendingUp className="w-5 h-5 text-[#2d5f43]" />
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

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

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.id}
              variants={itemVariants}
              whileHover={{ y: -4, borderColor: "rgba(45,95,67,0.35)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="p-8 rounded-3xl bg-transparent border border-white/5 hover:bg-[#1e1e1e]/60 transition-colors duration-300 group cursor-default"
            >
              <motion.div
                className="w-12 h-12 rounded-xl bg-[#242424] flex items-center justify-center mb-6 border border-white/5 group-hover:border-[#2d5f43]/30 group-hover:bg-[#2d5f43]/10 transition-all duration-300"
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.4 }}
              >
                {benefit.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-[#a1a1aa] text-sm leading-relaxed font-light">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
