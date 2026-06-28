import { motion } from 'framer-motion';

export const Hero = () => (
  <section className="relative h-screen flex flex-col justify-center items-center text-center p-6 overflow-hidden bg-[#0A0608]">
    
    {/* Imagen de Fondo con filtros de diseño */}
    <div className="absolute inset-0 z-0 opacity-20 filter blur-[2px] scale-105">
      <img 
        src="/Valle .jpeg" 
        alt="Fondo Oro Dulce" 
        className="w-full h-full object-cover"
      />
    </div>

    {/* Capas de degradado para fusionar la imagen con el fondo negro */}
    <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0A0608]/80 to-[#0A0608] z-1" />
    <div className="absolute inset-0 bg-linear-to-t from-[#0A0608] via-transparent to-[#0A0608]/40 z-1" />

    {/* Contenido Principal */}
    <div className="relative z-10 space-y-4">
      <motion.h1 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-linear-to-b from-white via-amber-200 to-amber-500 uppercase tracking-tighter drop-shadow-2xl"
      >
        Ruta del Oro Dulce
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 0.6, duration: 0.8 }}
        className="text-lg md:text-2xl text-amber-100/70 uppercase tracking-[0.3em] font-light drop-shadow"
      >
        El sabor de la zona alta - Paicho y Tomayapo
      </motion.p>
      <motion.button 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-8 px-8 py-3 border border-amber-500/40 bg-amber-600/10 hover:bg-amber-600/30 text-amber-400 font-bold rounded-full uppercase tracking-widest text-xs transition-all duration-300 shadow-[0_0_30px_rgba(217,119,6,0.15)]"
      >
        Descubrir Experiencia
      </motion.button>
    </div>
  </section>
);