import { motion } from 'framer-motion';
import { Church, Store } from 'lucide-react';

export const Complementarios = () => {
  const sitios = [
    {
      titulo: "Iglesia del Obispo del Carmen",
      icono: <Church className="w-6 h-6 text-amber-500" />,
      desc: "Espacio comunitario local dedicado al culto y la oración, ideal para los amantes del turismo histórico-religioso que buscan conocer la arquitectura colonial de los templos de la zona alta.",
      imagen: "iglesia.jpeg" // Pon aquí el nombre de la foto que quieras
    },
    {
      titulo: "Tienda Bartolomé",
      icono: <Store className="w-6 h-6 text-amber-500" />,
      desc: "Pequeño comercio local estratégico de abastecimiento. Ofrece principalmente productos básicos de consumo diario y snacks para los excursionistas que recorren el circuito de forma autónoma.",
      imagen: "feria.jpeg" // Pon aquí el nombre de la foto que quieras
    }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-amber-950/30">
      <h2 className="text-4xl font-black text-amber-500 mb-4 text-center uppercase tracking-tight">Atractivos Complementarios</h2>
      <p className="text-center text-gray-500 max-w-xl mx-auto mb-16 text-sm uppercase tracking-widest">Patrimonio y servicios locales de soporte</p>
      
      <div className="grid md:grid-cols-2 gap-8">
        {sitios.map((sitio, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-black/30 border border-amber-500/10 rounded-3xl overflow-hidden grid sm:grid-cols-12 shadow-xl"
          >
            <div className="sm:col-span-5 h-48 sm:h-full relative">
              <img src={`/${sitio.imagen}`} alt={sitio.titulo} className="w-full h-full object-cover" />
            </div>
            <div className="sm:col-span-7 p-6 flex flex-col justify-center text-left space-y-3">
              <div className="flex items-center gap-3">
                {sitio.icono}
                <h3 className="text-xl font-bold text-amber-400">{sitio.titulo}</h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">{sitio.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};