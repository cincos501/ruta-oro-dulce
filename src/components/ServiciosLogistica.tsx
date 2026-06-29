import { motion } from 'framer-motion';

export const ServiciosLogistica = () => {
  const servicios = [
    { titulo: "Hospedaje", desc: "Inexistencia de hoteles; existen solo 3 alojamientos rurales sencillos y hospedajes familiares de características comunitarias con habitaciones compartidas y baños comunes. Se recomienda pernocte masivo en Tarija." },
    { titulo: "Transporte", desc: "Minivans (Sindicato El Puente y Trans Tomayapo) desde Mercado Campesino a la altura del Sedag (06:00-15:00), con un precio promedio de 20 a 30 Bs por pasaje. Coordinación privada necesaria para tramos directos intermedios." },
    { titulo: "Alimentación", desc: "Existen aproximadamente 4 pensiones locales en el centro del pueblo y la Cabaña 'El Momentito' (Sandwiches de lomito mixto a 25 Bs). Atención de 07:00 a 20:00 horas ofreciendo comida mayormente criolla." },
    { titulo: "Salud y Emergencia", desc: "Centro de Salud Paicho Sud, establecimiento médico de 1er nivel con capacidad de internación dentro de la red de salud del Departamento de Tarija." },
    { titulo: "Recreación y Viajes", desc: "Empresas formales nulas en las comunidades; el circuito se maneja de forma autónoma con transporte sindicalizado o mediante Operadoras Receptivas desde la ciudad de Tarija." }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-amber-950/20">
      <h2 className="text-4xl font-black text-amber-500 mb-12 text-center uppercase tracking-tight">Servicios Incluidos en la Ruta</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicios.map((s, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-amber-950/10 p-6 rounded-2xl border border-amber-500/10 hover:border-amber-500/30 transition-all text-left"
          >
            <h3 className="text-xl font-bold text-amber-400 mb-3">{s.titulo}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};