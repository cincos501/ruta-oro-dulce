import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Radio, CloudSun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AudioGuia = () => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Inicializar el elemento de audio nativo de HTML
    audioRef.current = new Audio('/audioguia.mp3');
    
    audioRef.current.onended = () => setPlaying(false);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => console.log("Falta cargar el archivo audioguia.mp3 en /public", err));
    }
    setPlaying(!playing);
  };

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-6">
      <div className="md:col-span-8 bg-linear-to-r from-amber-950/20 to-black p-8 rounded-3xl border border-amber-500/20 flex flex-col md:flex-row items-center gap-6 justify-between backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-amber-500/10 rounded-full border border-amber-500/30 text-amber-500">
            <Radio className={`w-6 h-6 ${playing ? 'animate-pulse' : ''}`} />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-amber-400 text-lg">Audio Guía del Circuito</h4>
            <p className="text-xs text-gray-500 uppercase tracking-widest mt-0.5">Escucha el guión técnico en tiempo real</p>
          </div>
        </div>

        <button 
          onClick={toggleAudio}
          className="flex items-center gap-3 bg-amber-600 hover:bg-amber-500 text-white font-bold px-6 py-3 rounded-full text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(217,119,6,0.2)] shrink-0 cursor-pointer"
        >
          {playing ? (
            <>
              <Pause className="w-4 h-4 fill-white" />
              <span>Pausar Guía</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Escuchar Guía</span>
            </>
          )}
        </button>
      </div>

      <div className="md:col-span-4 bg-black/40 border border-amber-500/10 p-6 rounded-3xl flex items-center gap-4 backdrop-blur-sm text-left">
        <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-500">
          <CloudSun className="w-6 h-6" />
        </div>
        <div>
          <h5 className="font-bold text-amber-400 text-sm">Estado del Valle</h5>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
            <span className="text-white font-medium text-xs uppercase tracking-wider">Cosecha Activa</span>
          </div>
          <p className="text-[11px] text-gray-500 mt-1">Época ideal: Dic - Mar. Huertos abiertos.</p>
        </div>
      </div>

      <div className="md:col-span-12 w-full">
        <AnimatePresence>
          {playing && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-amber-950/5 border border-amber-500/10 p-6 rounded-2xl text-sm text-gray-400 leading-relaxed italic text-left overflow-hidden shadow-inner"
            >
              "Bienvenidos a la Ruta del Oro Dulce: Paicho y Tomayapo. Nos encontramos en el municipio de El Puente, provincia Méndez del departamento de Tarija. Esta ruta de agroturismo tiene como propósito mostrar la riqueza agrícola, cultural y gastronómica de la región, destacando al durazno como uno de sus principales símbolos productivos..."
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};