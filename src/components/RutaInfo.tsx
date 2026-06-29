import { motion } from 'framer-motion';

export const RutaInfo = () => (
  <section className="py-24 px-6 max-w-6xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-amber-950/10 p-8 md:p-12 rounded-4xl border border-amber-500/10 backdrop-blur-sm grid md:grid-cols-12 gap-8 items-center"
    >
      <div className="md:col-span-8 text-left space-y-6">
        <h2 className="text-4xl font-black text-amber-500 uppercase tracking-tight">Descripción de la Ruta</h2>
        
        <p className="text-lg text-gray-300 leading-relaxed">
          La <strong>Ruta del Oro Dulce: Paicho y Tomayapo</strong> es una propuesta de agroturismo y turismo rural comunitario en el municipio de El Puente, Tarija. Su finalidad es poner en valor la producción tradicional del durazno de altura, promoviendo el conocimiento de las actividades agrícolas, costumbres locales y paisajes de la región.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
          <div className="bg-black/40 p-4 rounded-xl border border-amber-500/10">
            <p className="text-amber-500 text-xs font-bold uppercase tracking-wider">Duración</p>
            <p className="text-white text-sm font-medium mt-1">6 a 8 horas (1 día)</p>
          </div>
          <div className="bg-black/40 p-4 rounded-xl border border-amber-500/10">
            <p className="text-amber-500 text-xs font-bold uppercase tracking-wider">Temporada</p>
            <p className="text-white text-sm font-medium mt-1">Diciembre a Marzo</p>
          </div>
          <div className="bg-black/40 p-4 rounded-xl border border-amber-500/10">
            <p className="text-amber-500 text-xs font-bold uppercase tracking-wider">Ubicación</p>
            <p className="text-white text-sm font-medium mt-1">El Puente, Tarija</p>
          </div>
        </div>
      </div>

      {/* Contenedor del Logo con mezcla inteligente de color */}
      <div className="md:col-span-4 flex justify-center bg-white p-4 rounded-2xl shadow-inner border border-amber-500/20">
        <img 
          src="/logojpeg.jpeg" 
          alt="Logo Ruta del Oro Dulce" 
          className="max-h-55 object-contain"
        />
      </div>
    </motion.div>
  </section>
);