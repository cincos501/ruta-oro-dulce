import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface NodoProps {
  titulo: string;
  descripcion: string;
  imagen: string;
  actividades: string[];
  inverso?: boolean;
}

export const Nodo = ({ titulo, descripcion, imagen, actividades, inverso = false }: NodoProps) => {
  // Variantes de animación para el contenedor de la lista
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Retraso entre la aparición de cada actividad
      },
    },
  };

  // Variantes de animación para cada actividad individual
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`grid md:grid-cols-2 gap-12 items-center ${inverso ? 'md:flex-row-reverse' : ''}`}
    >
      {/* Imagen Grande */}
      <div className="h-100 w-full rounded-3xl overflow-hidden shadow-2xl border border-amber-500/20 relative group">
        <img src={`/${imagen}`} alt={titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-linear-to-t from-[#0A0608] via-transparent to-transparent opacity-80" />
      </div>

      {/* Contenido (Descripción + Actividades) */}
      <div className="space-y-6">
        <h3 className="text-4xl font-black text-amber-500 uppercase tracking-tight">{titulo}</h3>
        
        <div className="bg-amber-950/10 p-6 rounded-2xl border border-amber-500/10 backdrop-blur-sm">
          <p className="text-gray-300 leading-relaxed text-base">{descripcion}</p>
        </div>

        <div className="space-y-3">
          <h4 className="text-amber-500 font-bold uppercase tracking-widest text-xs">Actividades</h4>
          
          {/* Contenedor animado con Scroll */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-2.5"
          >
            {actividades.map((act, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="flex items-center text-gray-400 text-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-500 mr-3 shrink-0" />
                <span>{act}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};