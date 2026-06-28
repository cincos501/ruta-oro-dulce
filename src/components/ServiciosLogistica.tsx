import { motion } from 'framer-motion';

export const ServiciosLogistica = () => {
  const servicios = [
    { titulo: "Hospedaje", desc: "Inexistencia de hoteles; existen solo 3 alojamientos rurales sencillos. Se recomienda pernocte en Tarija." },
    { titulo: "Transporte", desc: "Minivans (Sindicato El Puente/Trans Tomayapo) desde Mercado Campesino (06:00-15:00). Coordinación privada para tramos directos." },
    { titulo: "Alimentación", desc: "Cabaña 'El Momentito' (Sandwiches de lomito a 25bs) y pensiones locales con comida criolla." },
    { titulo: "Salud y Emergencia", desc: "Centro de Salud Paicho Sud (1er nivel) con capacidad de internación." },
    { titulo: "Recreación y Agencias", desc: "Empresas formales nulas; el flujo se maneja de forma autónoma o con operadores de Tarija." },
    { titulo: "Abastecimiento", desc: "Tienda 'Bartolomé' para productos básicos de consumo diario." }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl font-black text-amber-500 mb-12 text-center">Servicios Incluidos en la Ruta</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicios.map((s, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-amber-950/20 p-6 rounded-2xl border border-amber-500/10 hover:border-amber-500/30 transition-all"
          >
            <h3 className="text-xl font-bold text-amber-400 mb-3">{s.titulo}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};