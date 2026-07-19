import { useMemo } from "react";
import allProducts from "../data/catalog.json";

export default function NovedadesTicker() {
  // Selección de 4 fotos destacadas de las novedades
  const featuredNovedades = useMemo(() => {
    const idsToFind = [223, 328, 415, 510];
    return idsToFind
      .map(id => allProducts.find(p => p.id === id))
      .filter(Boolean); // Filtrar nulls por seguridad
  }, []);

  return (
    <section className="relative w-full bg-[#050505] pt-16 pb-20 overflow-hidden border-b border-white/5">
      
      {/* CABECERA SECCIÓN */}
      <div className="max-w-6xl mx-auto px-6 mb-12 flex flex-col items-center text-center select-none">
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#e27396] font-bold mb-3 block">
          Nuevas Creaciones
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-white italic font-bold">
          Novedades
        </h2>
        <p className="max-w-md mx-auto text-neutral-400 text-xs font-light mt-3 leading-relaxed">
          Las últimas incorporaciones de nuestro taller. Diseños únicos listos para tejer.
        </p>
      </div>

      {/* GALERÍA DE FOTOS HORIZONTAL (FILA ÚNICA GRANDE) */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featuredNovedades.map((product) => (
            <a 
              key={product.id}
              href="/collections"
              className="group relative block aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/5 bg-neutral-900 shadow-md hover:shadow-xl hover:border-[#e27396]/20 transition-all duration-500 cursor-pointer"
            >
              <img 
                src={product.img} 
                alt={product.title} 
                className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
              />
              {/* Overlay sutil al hacer hover */}
              <div className="absolute inset-0 bg-[#e27396]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
          ))}
        </div>
      </div>

      {/* BOTÓN AL CATÁLOGO COMPLETO */}
      <div className="mt-12 flex justify-center relative z-10">
        <a 
          href="/collections" 
          className="px-8 py-3.5 bg-transparent hover:bg-white text-white hover:text-black border border-white/20 hover:border-white font-bold uppercase tracking-[0.2em] text-[10px] rounded-full transition-all duration-300 active:scale-95 shadow-md shadow-black/30"
        >
          Ver todo el catálogo
        </a>
      </div>

    </section>
  );
}
