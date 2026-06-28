import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

export const Localizacion = () => {
  const puntosRuta = [
    { id: 1, nombre: "Cieneguillas (Feria)", x: "20%", y: "75%", desc: "Inicio de la ruta desde la Ruta Nacional N.º 1" },
    { id: 2, nombre: "Parroquia San Francisco", x: "45%", y: "50%", desc: "Eje cultural e histórico en el Valle de Tomayapo" },
    { id: 3, nombre: "Paicho Chilcas", x: "70%", y: "35%", desc: "Recinto ferial y productores de durazno de altura" },
    { id: 4, nombre: "Valle de Paicho Centro", x: "90%", y: "20%", desc: "Núcleo productivo y secado tradicional de pelón" },
  ];

  return (
    <section className="py-24 bg-[#0A0608] text-white px-6 border-t border-amber-950/40">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Texto Técnico Izquierda */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="flex items-center gap-3">
            <Navigation className="text-amber-500 w-6 h-6 animate-pulse" />
            <span className="text-amber-500 uppercase tracking-widest text-sm font-bold">Cartografía Interactiva</span>
          </div>
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-white to-amber-400 uppercase">
            Localización de la Ruta
          </h2>
          <div className="space-y-4 text-gray-400 text-base leading-relaxed">
            <p>
              La <strong>Ruta del Oro Dulce</strong> se localiza en el municipio de El Puente, Segunda Sección Municipal de la provincia Eustaquio Méndez, al norte del departamento de Tarija, Bolivia.
            </p>
            <p>
              El acceso principal se realiza desde la ciudad de Tarija a través de la <strong>Ruta Nacional N.º 1</strong>, conectando por caminos vecinales los valles productivos de Paicho y Tomayapo. El área combina recursos naturales, paisajísticos y tradicionales que constituyen la esencia de la experiencia turística.
            </p>
          </div>
        </motion.div>

        {/* Mapa Interactivo Estilo "Holograma" Derecha */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 bg-black/40 border border-amber-500/10 rounded-4xl p-8 relative h-112.5 flex flex-col justify-between overflow-hidden shadow-[0_0_50px_rgba(217,119,6,0.05)] backdrop-blur-md"
        >
          {/* Fondo Cuadrícula de mapa satelital antiguo */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-size-[24px_24px]"></div>
          
          <div className="relative w-full h-full">
            {/* SVG: Línea de trayectoria animada que conecta los puntos */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <motion.path
                d="M 20 75 Q 35 65 45 50 T 70 35 T 90 20"
                fill="none"
                stroke="rgba(245, 158, 11, 0.3)"
                strokeWidth="0.7"
                strokeDasharray="2,2"
              />
              <motion.path
                d="M 20 75 Q 35 65 45 50 T 70 35 T 90 20"
                fill="none"
                stroke="url(#oroGradient)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="oroGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#fef08a" />
                </linearGradient>
              </defs>
            </svg>

            {/* Marcadores Interactivos (Pines en el Mapa) */}
            {puntosRuta.map((punto) => (
              <div
                key={punto.id}
                className="absolute group transition-transform duration-300 hover:scale-110"
                style={{ left: punto.x, top: punto.y }}
              >
                {/* Ping de efecto de radar */}
                <span className="absolute -left-2 -top-2 w-8 h-8 bg-amber-500/20 rounded-full animate-ping pointer-events-none"></span>
                
                {/* Pin con Icono */}
                <MapPin className="w-5 h-5 text-amber-500 drop-shadow-[0_0_10px_#d97706] cursor-pointer" />
                
                {/* Tooltip emergente al pasar el mouse por encima */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-[#140F11] border border-amber-500/30 text-white rounded-xl p-3 text-xs opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-300 z-50 shadow-xl">
                  <p className="font-bold text-amber-400 mb-1">{punto.nombre}</p>
                  <p className="text-gray-400 text-[10px]">{punto.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-xs text-gray-500 border-t border-amber-950/40 pt-4 z-10">
            <span>Región: Zona Alta de El Puente</span>
            <span>Altitud Aprox: ~2,400 msnm</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};