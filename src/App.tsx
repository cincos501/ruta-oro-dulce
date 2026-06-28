import { Hero } from './components/Hero';
import { RutaInfo } from './components/RutaInfo';
import { Nodo } from './components/Nodo';
import { AudioGuia } from './components/AudioGuia';
import { Complementarios } from './components/Complementarios'; // <-- NUEVO
import { Temporalidad } from './components/Temporalidad';
import { Localizacion } from './components/Localizacion';
import { ServiciosLogistica } from './components/ServiciosLogistica';
import { PresupuestoAgencias } from './components/PresupuestoAgencias'; // <-- NUEVO
import { Promocion } from './components/Promocion'; // <-- NUEVO
import { ChatBot } from './components/ChatBot';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="bg-[#0A0608] text-[#F0F0F0] min-h-screen w-full overflow-x-hidden">
      
      {/* 1. Cabecera Fluida con Fondo */}
      <Hero />
      
      {/* 2. Resumen Descriptivo y Ficha Técnica */}
      <RutaInfo />

      {/* 3. AudioGuía Avanzada (Se activa con archivo mp3 real) */}
      <AudioGuia />

      {/* 4. Nodos de la Ruta con Diseño Intercalado (ZIG-ZAG) */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-32">
        <h2 className="text-5xl font-black text-center text-amber-500 mb-20 uppercase tracking-tight">Nodos Espaciales</h2>
        
        {/* NODO 1: Normal (Imagen Izquierda) */}
        <Nodo 
          titulo="Feria del Durazno (Cieneguillas)"
          imagen="feria.jpeg"
          descripcion="La Feria del Durazno y Subproductos de Tomayapo se realiza anualmente junto a la sede comunal y la cancha deportiva. Es un espacio clave para fortalecer la economía de los productores locales y difundir las tradiciones culturales del valle."
          actividades={["Recorrido por los puestos de exposición y venta de duraznos frescos.", "Degustación de duraznos y productos derivados.", "Compra de pelón, mermeladas, conservas y dulces artesanales.", "Degustación de gastronomía típica de la región.", "Observación de las diferentes variedades de durazno.", "Disfrutar de presentaciones de música y danzas folclóricas.", "Interacción con los productores para conocer el proceso de cultivo."]}
        />

        {/* NODO 2: Inverso (Imagen Derecha) */}
        <Nodo 
          titulo="Parroquia San Francisco"
          imagen="iglesia.jpeg"
          inverso={true}
          descripcion="Principal atractivo religioso y cultural de Tomayapo, ubicado frente a la plaza principal de la comunidad. Este templo constituye uno de los ejes espirituales más importantes de la región y es famoso por albergar la tradicional danza de 'Los Michizos' cada 4 de octubre."
          actividades={["Visita guiada al templo y apreciación de su arquitectura.", "Turismo religioso y cultural en el corazón de Tomayapo.", "Participación en la festividad patronal de San Francisco de Asís.", "Observación de la danza tradicional única de Los Michizos.", "Conocer las costumbres y tradiciones de identidad cultural."]}
        />

        {/* NODO 3: Normal (Imagen Izquierda) */}
        <Nodo 
          titulo="El Valle de Paicho (Paicho Centro)"
          imagen="Valle .jpeg"
          descripcion="Valle interandino reconocido por su clima templado y tierras fértiles, rodeado de montañas y pequeñas quebradas. Durante la temporada de cosecha, los huertos muestran abundante producción y se puede presenciar de cerca el secado tradicional del pelón junto al cauce del río. Nota: Al ser propiedades privadas, se recomienda solicitar autorización antes de ingresar."
          actividades={["Recorrido guiado por huertos familiares de durazno.", "Observación activa de la cosecha tradicional.", "Explicación del proceso de secado y elaboración del pelón.", "Degustación de productos derivados artesanales.", "Recorrer el pueblo y observar el paisaje agrícola desde caminos públicos."]}
        />

        {/* NODO 4: Inverso (Imagen Derecha) */}
        <Nodo 
          titulo="Feria de Paicho Chilcas"
          imagen="Chilcas .jpeg"
          inverso={true}
          descripcion="La Feria del Durazno y Productos Derivados de Paicho Chilcas es uno de los principales eventos productivos y culturales del municipio de El Puente. Reúne a productores y visitantes sobre la vía principal de acceso durante la temporada de recolección para promover el fruto de altura."
          actividades={["Recorrer los puestos del recinto ferial.", "Degustar duraznos frescos recién cosechados.", "Compra de mermeladas, conservas, dulces artesanales y pelón.", "Disfrutar de la gastronomía típica regional.", "Observar presentaciones de música y danzas folclóricas.", "Tomar fotografías de los atractivos productivos locales."]}
        />
      </section>

      {/* 5. Atractivos Complementarios de Soporte */}
      <Complementarios />

      {/* 6. Temporalidad de la Ruta (Modo Oscuro) */}
      <Temporalidad />

      {/* 7. Cartografía con Animación de Trayecto */}
      <Localizacion />

      {/* 8. Cotizador Inteligente integrado a WhatsApp */}
      <PresupuestoAgencias />

      {/* 9. Cuadrícula Logística de Servicios Generales */}
      <ServiciosLogistica />

      {/* 10. Portafolio de Material de Promoción (Marketing) */}
      <Promocion />

      {/* 11. Cierre de Créditos Académicos */}
      <Footer />

      {/* Asistente Inteligente Flotante */}
      <ChatBot />
      
    </main>
  );
}

export default App;