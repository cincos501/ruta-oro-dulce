import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export const Temporalidad = () => (
  <section className="py-24 bg-[#0A0608] text-white px-6 border-t border-amber-950/40 relative overflow-hidden">
    {/* Destello de fondo ámbar sutil para mantener el look holográfico */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-62.5 bg-amber-600/5 blur-[120px] rounded-full pointer-events-none"></div>

    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-4xl mx-auto text-center relative z-10 space-y-6"
    >
      <div className="flex justify-center mb-2">
        <Calendar className="w-8 h-8 text-amber-500 animate-pulse" />
      </div>
      <h2 className="text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-white to-amber-500 uppercase tracking-tight">
        Temporalidad de la Ruta
      </h2>
      <div className="bg-amber-950/10 p-8 rounded-3xl border border-amber-500/10 backdrop-blur-sm text-gray-300 space-y-4 text-base leading-relaxed text-justify md:text-center">
        <p>
          La ruta turística <strong>"Oro Dulce"</strong> puede realizarse durante todo el año; sin embargo, la temporada recomendada es de <strong>diciembre a marzo</strong>, ya que en estos meses ocurre la cosecha del durazno y se desarrollan las principales ferias en Cieneguillas y Paicho Chilcas.
        </p>
        <p>
          Durante este período los visitantes pueden participar en la cosecha, conocer el secado para la elaboración del pelón e interactuar con los productores. La visita al valle de Paicho Centro resulta más atractiva en esta época debido al paisaje agrícola característico. Asimismo, la Parroquia San Francisco de Asís puede visitarse durante todo el año complementando la experiencia.
        </p>
      </div>
    </motion.div>
  </section>
);