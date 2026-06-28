import { useState } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "¡Hola! Soy Duraznito Bot, tu asistente de la Ruta del Oro Dulce. ¿En qué puedo ayudarte hoy?", isBot: true }
  ]);
  const [input, setInput] = useState("");

  const preguntasFrecuentes = [
    { q: "¿Cuándo es la mejor época?", a: "La temporada recomendada es de diciembre a marzo, durante la cosecha del durazno y las grandes ferias." },
    { q: "¿Cómo llego desde Tarija?", a: "Puedes abordar un minivan de la Asociación de transporte del Río San Juan de Oro en el Mercado Campesino." },
    { q: "¿Dónde puedo comer?", a: "Te recomendamos la Cabaña 'El Momentito' en la ruta, famosa por sus sándwiches de lomito mixto a 25 Bs." }
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    const newMsg = { id: Date.now(), text, isBot: false };
    setMessages(prev => [...prev, newMsg]);
    setInput("");

    // Respuesta simulada de inteligencia artificial de pruebas
    setTimeout(() => {
      let replyText = "Lo siento, soy un asistente en fase de pruebas de la UAJMS. Para más detalles revisa nuestra guía logística.";
      
      if (text.toLowerCase().includes("época") || text.toLowerCase().includes("cuando")) {
        replyText = preguntasFrecuentes[0].a;
      } else if (text.toLowerCase().includes("tarija") || text.toLowerCase().includes("llegar") || text.toLowerCase().includes("transporte")) {
        replyText = preguntasFrecuentes[1].a;
      } else if (text.toLowerCase().includes("comer") || text.toLowerCase().includes("comida") || text.toLowerCase().includes("momentito")) {
        replyText = preguntasFrecuentes[2].a;
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: replyText, isBot: true }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 text-left">
      {/* Botón flotante */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-amber-600 hover:bg-amber-500 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(217,119,6,0.4)] cursor-pointer border border-amber-400/20"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* Ventana de Chat emergente */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-16 right-0 w-80 sm:w-96 h-[450px] bg-[#120E10] border border-amber-500/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-md"
          >
            {/* Cabecera */}
            <div className="bg-amber-950/40 p-4 border-b border-amber-500/10 flex items-center gap-3">
              <Bot className="w-5 h-5 text-amber-500" />
              <div>
                <h4 className="font-bold text-sm text-amber-400">Duraznito Bot</h4>
                <p className="text-[10px] text-green-500 uppercase font-bold tracking-wider">Asistente Virtual de Pruebas</p>
              </div>
            </div>

            {/* Mensajes */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-none">
              {messages.map(m => (
                <div key={m.id} className={`flex ${m.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-xs leading-relaxed shadow-md ${m.isBot ? 'bg-amber-950/20 text-gray-300 border border-amber-500/5' : 'bg-amber-600 text-white'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Sugerencias de clics rápidos */}
            <div className="p-2 bg-black/20 border-t border-amber-500/5 flex flex-wrap gap-1.5 justify-center">
              {preguntasFrecuentes.map((p, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleSend(p.q)}
                  className="text-[10px] bg-amber-950/40 hover:bg-amber-900/40 border border-amber-500/10 text-amber-400 rounded-full px-2.5 py-1 transition-all cursor-pointer"
                >
                  {p.q}
                </button>
              ))}
            </div>

            {/* Input para escribir */}
            <div className="p-3 border-t border-amber-500/10 bg-black/40 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="Pregúntame algo sobre la ruta..." 
                className="flex-1 bg-amber-950/10 border border-amber-500/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/40"
              />
              <button 
                onClick={() => handleSend(input)}
                className="bg-amber-600 hover:bg-amber-500 p-2 text-white rounded-xl transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};