import { useMemo } from "react";
import allProducts from "../data/catalog.json";

export default function NovedadesTicker() {
  // Filtrar los nuevos patrones (añadidos en el último lote)
  // - Accesorios: ID >= 219
  // - Marcapáginas: ID >= 510
  // - Amigurumis: ID >= 328 o nuevos IDs de juguetes (IDs >= 328)
  // - Para Bebés: ID >= 415
  const newProducts = useMemo(() => {
    return allProducts.filter(p => 
      (p.category === "Accesorios" && p.id >= 219) ||
      (p.category === "Marcapáginas" && p.id >= 510) ||
      (p.category === "Amigurumi" && p.id >= 328) ||
      (p.category === "Para Bebés" && p.id >= 415)
    );
  }, []);

  // Fila 1: Accesorios y Marcapáginas (se desplaza a la izquierda)
  const row1 = useMemo(() => {
    const items = newProducts.filter(p => p.category === "Accesorios" || p.category === "Marcapáginas");
    // Duplicar para el scroll infinito sin saltos
    return [...items, ...items];
  }, [newProducts]);

  // Fila 2: Amigurumis y Para Bebés (se desplaza a la derecha)
  const row2 = useMemo(() => {
    const items = newProducts.filter(p => p.category === "Amigurumi" || p.category === "Para Bebés");
    // Duplicar para el scroll infinito sin saltos
    return [...items, ...items];
  }, [newProducts]);

  return (
    <section className="relative w-full bg-[#050505] pt-24 pb-28 overflow-hidden">
      
      {/* Estilos locales autocontenidos para la marquesina animada */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeLeft 65s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeRight 65s linear infinite;
        }
        .marquee-container:hover .animate-marquee-left,
        .marquee-container:hover .animate-marquee-right {
          animation-play-state: paused;
        }
      `}} />

      {/* CABECERA SECCIÓN */}
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col items-center text-center select-none">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#e27396] font-bold mb-3 block">
          Recién salidos del taller
        </span>
        <h2 className="font-serif text-4xl md:text-6xl text-white italic font-bold">
          Nuevas Creaciones
        </h2>
        <p className="max-w-md mx-auto text-neutral-400 text-xs md:text-sm font-light mt-4 leading-relaxed">
          Echa un vistazo a nuestros últimos diseños añadidos al catálogo. Diseños únicos hechos a mano con amor.
        </p>
      </div>

      {/* CONTENEDOR DE MARQUESINAS CON GRADIENTES EN BORDES */}
      <div className="marquee-container relative w-full flex flex-col gap-6 md:gap-8 z-10 before:absolute before:left-0 before:top-0 before:h-full before:w-16 md:before:w-48 before:bg-gradient-to-r before:from-[#050505] before:to-transparent before:z-20 after:absolute after:right-0 after:top-0 after:h-full after:w-16 md:after:w-48 after:bg-gradient-to-l after:from-[#050505] after:to-transparent after:z-20">
        
        {/* FILA 1: DESPLAZAMIENTO IZQUIERDA */}
        <div className="w-full overflow-hidden flex">
          <div className="animate-marquee-left gap-4 md:gap-6 pr-4 md:pr-6">
            {row1.map((product, idx) => (
              <a 
                href={`/collections`}
                key={`row1-${product.id}-${idx}`}
                className="group relative w-40 md:w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 bg-neutral-900 shadow-md hover:border-[#e27396]/40 hover:shadow-[0_0_20px_rgba(226,115,150,0.15)] transition-all duration-500 block flex-none cursor-pointer"
              >
                {/* Imagen */}
                <img 
                  src={product.img} 
                  alt={product.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradiente sutil inferior */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Info Text Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1">
                  <span className="text-[7px] md:text-[8px] uppercase tracking-widest text-[#e27396] font-bold">
                    {product.category}
                  </span>
                  <h4 className="text-xs md:text-sm font-serif italic text-white font-semibold truncate">
                    {product.title.replace("Patrón PDF: ", "")}
                  </h4>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* FILA 2: DESPLAZAMIENTO DERECHA */}
        <div className="w-full overflow-hidden flex">
          <div className="animate-marquee-right gap-4 md:gap-6 pr-4 md:pr-6">
            {row2.map((product, idx) => (
              <a 
                href={`/collections`}
                key={`row2-${product.id}-${idx}`}
                className="group relative w-40 md:w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 bg-neutral-900 shadow-md hover:border-[#e27396]/40 hover:shadow-[0_0_20px_rgba(226,115,150,0.15)] transition-all duration-500 block flex-none cursor-pointer"
              >
                {/* Imagen */}
                <img 
                  src={product.img} 
                  alt={product.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradiente sutil inferior */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Info Text Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1">
                  <span className="text-[7px] md:text-[8px] uppercase tracking-widest text-[#e27396] font-bold">
                    {product.category}
                  </span>
                  <h4 className="text-xs md:text-sm font-serif italic text-white font-semibold truncate">
                    {product.title.replace("Patrón PDF: ", "")}
                  </h4>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* BOTÓN INVITACIÓN A VER TODO */}
      <div className="mt-20 flex justify-center relative z-10">
        <a 
          href="/collections" 
          className="px-8 py-4 bg-transparent hover:bg-white text-white hover:text-black border border-white/20 hover:border-white font-bold uppercase tracking-[0.2em] text-[10px] rounded-full transition-all duration-300 active:scale-95 shadow-md shadow-black/30"
        >
          Explorar Catálogo Completo
        </a>
      </div>

    </section>
  );
}
