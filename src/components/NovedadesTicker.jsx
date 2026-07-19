import { useMemo } from "react";
import allProducts from "../data/catalog.json";

export default function NovedadesTicker() {
  // Selección de 5 fotos destacadas de las novedades
  const featuredNovedades = useMemo(() => {
    const idsToFind = [223, 328, 415, 510, 219];
    return idsToFind
      .map(id => allProducts.find(p => p.id === id))
      .filter(Boolean); // Filtrar nulls por seguridad
  }, []);

  return (
    <section className="relative w-full bg-[#050505] pt-20 pb-24 overflow-hidden border-b border-white/5">
      
      {/* CABECERA SECCIÓN */}
      <div className="max-w-5xl mx-auto px-6 mb-16 flex flex-col items-center text-center select-none">
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#e27396] font-bold mb-3 block">
          Piezas de Colección
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-white italic font-bold">
          Nuevas Creaciones
        </h2>
        <p className="max-w-md mx-auto text-neutral-400 text-xs font-light mt-3 leading-relaxed">
          Una cuidadosa selección de nuestros últimos trabajos del taller.
        </p>
      </div>

      {/* DISEÑO ASIMÉTRICO (CUADRATURA CHECKERBOARD / ZIG-ZAG) */}
      <div className="max-w-5xl mx-auto px-6 flex flex-col gap-12 md:gap-16">
        {featuredNovedades.map((product, index) => {
          const isEven = index % 2 === 0;
          const cleanTitle = product.title.replace("Patrón PDF: ", "");

          return (
            <div 
              key={product.id}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
            >
              {isEven ? (
                <>
                  {/* COLUMNA 1: FOTO GRANDE */}
                  <a 
                    href="/collections" 
                    className="group relative block aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/5 bg-neutral-900 shadow-lg hover:border-[#e27396]/20 transition-all duration-500 cursor-pointer"
                  >
                    <img 
                      src={product.img} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-750 ease-out"
                    />
                  </a>
                  
                  {/* COLUMNA 2: NADA (TEXTO PORTFOLIO MINIMALISTA) */}
                  <div className="flex flex-col justify-center px-4 py-2 select-none">
                    <span className="text-[8px] uppercase tracking-[0.25em] text-[#e27396] font-bold mb-1">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl text-white italic mb-2">
                      0{index + 1}. {cleanTitle}
                    </h3>
                    <p className="text-[10px] text-neutral-400 font-light tracking-wide uppercase">
                      Dificultad: {product.difficulty}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* COLUMNA 1: NADA (TEXTO PORTFOLIO MINIMALISTA) */}
                  <div className="flex flex-col justify-center px-4 py-2 order-2 md:order-1 select-none md:text-right">
                    <span className="text-[8px] uppercase tracking-[0.25em] text-[#e27396] font-bold mb-1">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl text-white italic mb-2">
                      0{index + 1}. {cleanTitle}
                    </h3>
                    <p className="text-[10px] text-neutral-400 font-light tracking-wide uppercase">
                      Dificultad: {product.difficulty}
                    </p>
                  </div>

                  {/* COLUMNA 2: FOTO GRANDE */}
                  <a 
                    href="/collections" 
                    className="group relative block aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/5 bg-neutral-900 shadow-lg hover:border-[#e27396]/20 transition-all duration-500 cursor-pointer order-1 md:order-2"
                  >
                    <img 
                      src={product.img} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-750 ease-out"
                    />
                  </a>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* BOTÓN AL CATÁLOGO COMPLETO */}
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
