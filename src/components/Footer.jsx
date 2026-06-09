export default function Footer() {
  return (
    <footer className="bg-[#1c1c1c] pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      
      <div className="w-full overflow-hidden flex justify-center select-none opacity-[0.03] mb-16 md:mb-24">
        <div aria-hidden="true" className="text-[15vw] font-display font-black text-white whitespace-nowrap leading-none tracking-tighter">
          CHACUGYM
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="pt-8 border-t border-white/10 flex items-center justify-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-[#a1a1aa] text-sm text-center">
            <p>
              © {new Date().getFullYear()} ChacuGym. Todos los derechos reservados.
            </p>
            <span className="hidden md:block text-white/20">|</span>
            <p>
              Desarrollado por{" "}
              <a 
                href="https://chacuio.site/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white hover:text-[#2d5f43] font-medium transition-colors"
              >
                Chacuio
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
