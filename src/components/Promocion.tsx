import { motion } from 'framer-motion';
import { Image } from 'lucide-react';

export const Promocion = () => {
  const materiales = [
    { tag: "Afiche", img: "feria.jpeg" },
    { tag: "Tríptico Oficial", img: "Valle .jpeg" },
    { tag: "Mapa de Rutas", img: "Chilcas .jpeg" }
  ];

  return (
    <section className="py-24 px-6 bg-linear-to-b from-[#0A0608] to-black border-t border-amber-950/30 text-center">
      <h2 className="text-4xl font-black text-amber-500 uppercase tracking-tight mb-4">Material Promocional</h2>
      <p className="text-gray-500 text-sm uppercase tracking-widest max-w-xl mx-auto mb-16">Estrategia de comercialización y canales de distribución</p>
    
      <div className="grid sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {materiales.map((m, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.03 }}
            className="relative h-100 rounded-2xl overflow-hidden border border-amber-500/10 shadow-2xl group cursor-pointer"
          >
            <img src={`/${m.img}`} alt={m.tag} className="w-full h-full object-cover group-hover:blur-[2px] transition-all duration-500" />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6 text-left">
              <span className="bg-amber-600 text-black font-black text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full w-max mb-2 shadow-lg">
                {m.tag}
              </span>
              <h4 className="text-white font-bold text-sm flex items-center gap-2 group-hover:text-amber-400 transition-colors">
                <Image className="w-4 h-4" /> Ver Documento Digital
              </h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};