import { motion } from 'framer-motion';

export const Hero = () => (
  <section className="relative h-screen w-full flex flex-col justify-center items-center text-center p-6 overflow-hidden bg-[#0A0608]">
    
    {/* IMAGEN DE FONDO REEMPLAZADA POR EL STAND DE FERIA */}
    <div className="absolute inset-0 z-0 opacity-35 filter blur-[1px] scale-105 w-full h-full">
      <img 
        src="/logojpeg.jpeg" 
        alt="Stand Promocional Oro Dulce" 
        className="w-full h-full object-cover object-center"
      />
    </div>

    {/* Filtros oscuros de fusión para asegurar legibilidad */}
    <div className="absolute inset-0 bg-linear-to-b from-[#0A0608]/40 via-[#0A0608]/90 to-[#0A0608] z-1 w-full" />
    <div className="absolute inset-0 bg-linear-to-t from-[#0A0608] via-transparent to-[#0A0608]/50 z-1 w-full" />

    {/* Contenido Principal */}
    <div className="relative z-10 space-y-4 max-w-5xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-5xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-linear-to-b from-white via-amber-100 to-amber-500 uppercase tracking-tighter drop-shadow-2xl leading-none"
      >
        Ruta del Oro Dulce
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 0.6, duration: 0.8 }}
        className="text-sm md:text-xl text-amber-100/60 uppercase tracking-[0.4em] font-light drop-shadow px-4"
      >
        El sabor de la zona alta - Paicho y Tomayapo
      </motion.p>
      
      <motion.button 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-8 px-8 py-3 border border-amber-500/40 bg-amber-600/10 hover:bg-amber-600/30 text-amber-400 font-bold rounded-full uppercase tracking-widest text-xs transition-all duration-300 shadow-[0_0_30px_rgba(217,119,6,0.15)] cursor-pointer"
      >
        Descubrir Experiencia
      </motion.button>
    </div>
  </section>
);