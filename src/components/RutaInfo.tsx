import { motion } from 'framer-motion';

export const RutaInfo = () => (
  <section className="py-24 px-6 max-w-5xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-amber-950/20 p-10 rounded-4xl border border-amber-500/10"
    >
      <h2 className="text-4xl font-black text-amber-500 mb-8">Descripción de la Ruta</h2>
      
      <p className="text-lg text-gray-300 leading-relaxed mb-8">
        La <strong>Ruta del Oro Dulce: Paicho y Tomayapo</strong> es una propuesta de agroturismo y turismo rural comunitario en el municipio de El Puente, Tarija. 
        Su finalidad es poner en valor la producción tradicional del <strong>durazno de altura</strong>, fusionando actividades agrícolas, costumbres locales y paisajes únicos.
      </p>

      {/* Ficha técnica rápida */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 my-10">
        <div className="bg-black/40 p-4 rounded-xl border border-amber-500/20">
          <p className="text-amber-500 text-sm font-bold uppercase">Duración</p>
          <p className="text-white">6 a 8 horas (1 día)</p>
        </div>
        <div className="bg-black/40 p-4 rounded-xl border border-amber-500/20">
          <p className="text-amber-500 text-sm font-bold uppercase">Temporada</p>
          <p className="text-white">Noviembre a Marzo</p>
        </div>
        <div className="bg-black/40 p-4 rounded-xl border border-amber-500/20">
          <p className="text-amber-500 text-sm font-bold uppercase">Ubicación</p>
          <p className="text-white">El Puente, Tarija</p>
        </div>
      </div>

      <div className="space-y-4 text-gray-400">
        <p>El recorrido es una inmersión completa que integra:</p>
        <ul className="list-disc ml-6 space-y-2">
          <li><strong>Cieneguillas:</strong> Feria del Durazno y comercialización local.</li>
          <li><strong>Parroquia San Francisco de Asís:</strong> Valor histórico y religioso.</li>
          <li><strong>Paicho Chilcas:</strong> Interacción directa con productores frutícolas.</li>
          <li><strong>Valle de Paicho:</strong> Observación de huertos y técnicas de elaboración del pelón.</li>
        </ul>
      </div>
    </motion.div>
  </section>
);