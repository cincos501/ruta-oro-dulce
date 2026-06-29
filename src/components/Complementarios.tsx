import { motion } from 'framer-motion';
import { Church } from 'lucide-react';

export const Complementarios = () => {
  const sitio = {
    titulo: "Iglesia del obispo del carmen",
    icono: <Church className="w-6 h-6 text-amber-500" />,
    desc: "Es un espacio comunitario local dedicado al culto y la oración, ideal para quienes buscan conocer la arquitectura e historia de los templos de la región.",
    imagen: "iglesia.jpeg"
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-amber-950/30">
      <h2 className="text-4xl font-black text-amber-500 mb-4 text-center uppercase tracking-tight">Atractivo Complementario</h2>
      <p className="text-center text-gray-500 max-w-xl mx-auto mb-16 text-sm uppercase tracking-widest">Patrimonio Histórico-Religioso</p>
      
      <div className="flex justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-black/30 border border-amber-500/10 rounded-3xl overflow-hidden grid md:grid-cols-12 shadow-xl max-w-3xl w-full"
        >
          <div className="md:col-span-5 h-48 md:h-full relative">
            <img src={`/${sitio.imagen}`} alt={sitio.titulo} className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-7 p-8 flex flex-col justify-center text-left space-y-4">
            <div className="flex items-center gap-3">
              {sitio.icono}
              <h3 className="text-2xl font-bold text-amber-400 capitalize">{sitio.titulo}</h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{sitio.desc}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};