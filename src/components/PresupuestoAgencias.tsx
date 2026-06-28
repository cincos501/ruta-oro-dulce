import { useState } from 'react';
import { Calculator, MessageSquare } from 'lucide-react';

export const PresupuestoAgencias = () => {
  const [pasajeros, setPasajeros] = useState(1);
  const [agenciaSel, setAgenciaSel] = useState(0);

  const agencias = [
    { nombre: "Viva Tours", precio: 150, tel: "59171111111", dir: "Calle Sucre N° 345" },
    { nombre: "VTB! Operadora", precio: 140, tel: "59172222222", dir: "Av. Las Américas" },
    { nombre: "Explora Tarija", precio: 160, tel: "59173333333", dir: "Calle General Trigo" }
  ];

  const total = agencias[agenciaSel].precio * pasajeros;

  const handleWhatsApp = () => {
    const mensaje = `Hola ${agencias[agenciaSel].nombre}, me gustaría cotizar un paquete para la Ruta del Oro Dulce para ${pasajeros} personas.`;
    const url = `https://wa.me/${agencias[agenciaSel].tel}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto border-t border-amber-950/30">
      <div className="bg-amber-950/10 border border-amber-500/20 rounded-4xl p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center backdrop-blur-sm">
        
        {/* Controles de Selección */}
        <div className="space-y-6 text-left">
          <div className="flex items-center gap-3 text-amber-500 font-bold uppercase tracking-widest text-xs">
            <Calculator className="w-5 h-5" />
            <span>Cotizador Digital</span>
          </div>
          <h3 className="text-3xl font-black text-white uppercase">Planifica tu Inversión</h3>
          
          <div className="space-y-2">
            <label className="text-xs text-gray-500 uppercase tracking-wider font-bold">1. Selecciona la Agencia Receptiva</label>
            <div className="grid grid-cols-3 gap-2">
              {agencias.map((ag, idx) => (
                <button
                  key={idx}
                  onClick={() => setAgenciaSel(idx)}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${agenciaSel === idx ? 'bg-amber-600 border-amber-400 text-white shadow-lg' : 'bg-black/40 border-amber-500/10 text-gray-400 hover:border-amber-500/30'}`}
                >
                  {ag.nombre}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-gray-500 uppercase tracking-wider font-bold">2. Número de Viajeros</label>
            <div className="flex items-center gap-4 bg-black/40 p-2 border border-amber-500/10 rounded-xl w-max">
              <button onClick={() => setPasajeros(p => Math.max(1, p - 1))} className="w-8 h-8 rounded-lg bg-amber-950/40 border border-amber-500/20 font-bold text-amber-500 flex items-center justify-center cursor-pointer hover:bg-amber-900/30">-</button>
              <span className="w-8 text-center text-white font-bold text-sm">{pasajeros}</span>
              <button onClick={() => setPasajeros(p => p + 1)} className="w-8 h-8 rounded-lg bg-amber-950/40 border border-amber-500/20 font-bold text-amber-500 flex items-center justify-center cursor-pointer hover:bg-amber-900/30">+</button>
            </div>
          </div>
        </div>

        {/* Pantalla de Resultados de Cotización */}
        <div className="bg-black/60 border border-amber-500/10 rounded-2xl p-6 flex flex-col justify-between h-full text-left relative overflow-hidden">
          <div className="space-y-4">
            <span className="text-[10px] bg-green-500/10 border border-green-500/20 text-green-400 font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">Precios Promedio</span>
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-wider">Operador Oficial Seleccionado</p>
              <h4 className="text-xl font-bold text-amber-400 mt-1">{agencias[agenciaSel].nombre}</h4>
              <p className="text-[11px] text-gray-600 italic mt-0.5">Ubicación: {agencias[agenciaSel].dir} (Tarija Receptiva)</p>
            </div>
            <div className="pt-2 border-t border-amber-950/40">
              <p className="text-gray-500 text-xs uppercase tracking-wider">Costo Estimado</p>
              <p className="text-4xl font-black text-white mt-1">{total} <span className="text-sm font-bold text-amber-500">BOB</span></p>
            </div>
          </div>

          <button 
            onClick={handleWhatsApp}
            className="mt-6 w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-black font-black text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(37,211,102,0.15)] cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-black" />
            <span>Contactar por WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};