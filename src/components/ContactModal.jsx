import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, Send, Loader2, CheckCircle2 } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function ContactModal({ isOpen, onClose }) {
  const [status, setStatus] = useState("idle"); 

  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      document.body.style.overflow = "hidden";
      setStatus("idle");
    } else {
      document.body.style.paddingRight = "0px";
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.paddingRight = "0px";
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    
    const formData = new FormData(e.target);
    const data = {
      user_name: formData.get("name"),
      user_email: formData.get("email"),
      gym_name: formData.get("gym"),
      message: formData.get("message"),
    };

    try {
      await emailjs.send(
        import.meta.env.PUBLIC_EMAILJS_SERVICE_ID,
        import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID,
        data,
        import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
    } catch (error) {
      console.error("Error enviando email:", error);
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-black/90"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg bg-[#1c1c1c] rounded-3xl overflow-hidden border border-[#2d5f43]/30 shadow-2xl shadow-black/80 z-10 p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-black/40 text-white/60 hover:text-white hover:bg-black/80 transition-colors z-20 cursor-pointer"
          aria-label="Cerrar modal"
        >
          <X size={20} />
        </button>

        <h3 className="text-3xl font-display font-bold text-white mb-2">Reclamar Cupo</h3>
        <p className="text-[#a1a1aa] mb-8">Déjanos tus datos. Te contactaremos en menos de 24hs para activarte la cuenta con los beneficios de lanzamiento.</p>

        {status === "success" ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-10 text-center"
          >
            <div className="w-16 h-16 bg-[#2d5f43]/20 rounded-full flex items-center justify-center mb-4 border border-[#2d5f43]/40">
              <CheckCircle2 className="text-[#2d5f43]" size={32} />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">¡Solicitud Enviada!</h4>
            <p className="text-[#a1a1aa] mb-6">Nos pondremos en contacto contigo lo antes posible al correo que nos proporcionaste.</p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-[#242424] hover:bg-[#2a2a2a] text-white rounded-xl transition-colors font-medium border border-white/5 cursor-pointer"
            >
              Cerrar
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">Nombre Completo</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Juan Pérez"
                className="w-full bg-[#242424] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#2d5f43] focus:ring-1 focus:ring-[#2d5f43] transition-all"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="juan@email.com"
                  className="w-full bg-[#242424] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#2d5f43] focus:ring-1 focus:ring-[#2d5f43] transition-all"
                />
              </div>
              <div>
                <label htmlFor="gym" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">Nombre del Gimnasio</label>
                <input
                  type="text"
                  id="gym"
                  name="gym"
                  required
                  placeholder="Iron Fitness"
                  className="w-full bg-[#242424] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#2d5f43] focus:ring-1 focus:ring-[#2d5f43] transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">Mensaje</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                defaultValue="Hola equipo de ChacuGym, me gustaría solicitar una demo de la plataforma para mi gimnasio."
                className="w-full bg-[#242424] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#2d5f43] focus:ring-1 focus:ring-[#2d5f43] transition-all resize-none"
              ></textarea>
            </div>

            {status === "error" && (
              <p className="text-red-400 text-sm">Hubo un error al enviar el mensaje. Por favor intenta de nuevo.</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="group flex items-center justify-center gap-2 w-full py-4 mt-2 bg-[#2d5f43] hover:bg-[#244f36] text-white font-medium rounded-xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-[#2d5f43]/20 cursor-pointer"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  Enviar Solicitud
                  <Send size={16} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
