import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between border-b border-white/5 bg-[#1c1c1c]/50 backdrop-blur-md"
    >
      <div className="flex items-center cursor-pointer">
        <span className="text-white font-bold text-2xl tracking-tight">
          CHACU<span className="text-[#2d5f43]">GYM</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {["Características", "Galería", "Beneficios"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-[#a1a1aa] hover:text-white text-sm font-medium transition-colors">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <a href="#demo" className="px-5 py-2.5 bg-[#2d5f43] hover:bg-[#244f36] text-white text-sm font-medium rounded-xl transition-all shadow-lg shadow-[#2d5f43]/20 hover:shadow-[#2d5f43]/40">
          Solicitar Demo
        </a>
      </div>
    </motion.nav>
  );
}
