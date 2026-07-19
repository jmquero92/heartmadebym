import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

import allProducts from "../data/catalog.json";

const categories = ["Todo", "Navidad", "Accesorios", "Amigurumi", "Para Bebés", "Marcapáginas"];

export default function CollectionsGrid() {
  const [selectedCategory, setSelectedCategory] = useState("Todo");
  const [selectedId, setSelectedId] = useState(null);

  // Filtrado de productos
  const filteredProducts = useMemo(() => {
    return selectedCategory === "Todo" 
      ? allProducts 
      : allProducts.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  // Encontrar el producto seleccionado actualmente
  const selectedProduct = useMemo(() => allProducts.find((p) => p.id === selectedId), [selectedId]);

  // --- LÓGICA DE NAVEGACIÓN (NEXT / PREV) ---
  const handleNext = useCallback(() => {
    if (!selectedId) return;
    const currentIndex = filteredProducts.findIndex(p => p.id === selectedId);
    if (currentIndex === -1) return; 
    const nextIndex = (currentIndex + 1) % filteredProducts.length; 
    setSelectedId(filteredProducts[nextIndex].id);
  }, [selectedId, filteredProducts]);

  const handlePrev = useCallback(() => {
    if (!selectedId) return;
    const currentIndex = filteredProducts.findIndex(p => p.id === selectedId);
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + filteredProducts.length) % filteredProducts.length; 
    setSelectedId(filteredProducts[prevIndex].id);
  }, [selectedId, filteredProducts]);

  // --- TECLADO (Flechas y ESC) ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedId) return;
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId, handleNext, handlePrev]); 

  return (
    <div className="w-full max-w-7xl mx-auto px-6 pb-20">
      
      {/* PESTAÑAS DE FILTROS */}
      <div className="flex overflow-x-auto snap-x justify-start md:justify-center gap-4 md:gap-8 mb-12 md:mb-16 pb-4 md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] select-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
                setSelectedCategory(cat);
                setSelectedId(null); 
            }}
            className={`text-[10px] md:text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full border transition-all duration-300 whitespace-nowrap flex-none snap-center ${
              selectedCategory === cat 
                ? "bg-[#2c2420] text-white border-[#2c2420] font-bold shadow-sm" 
                : "bg-white text-neutral-500 border-[#2c2420]/10 hover:border-[#2c2420]/40 hover:text-[#2c2420]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID DE PRODUCTOS */}
      <motion.div 
        layout
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-8 md:gap-y-16"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => {
            const mockOriginalPrice = product.price ? (product.price * 1.45).toFixed(2) : null;
            
            return (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer flex flex-col"
                onClick={() => setSelectedId(product.id)} 
              >
                {/* Contenedor Imagen */}
                <div className="relative aspect-[3/4] overflow-hidden bg-white mb-4 rounded-xl shadow-sm border border-neutral-200 hover:border-rose-300 hover:shadow-md transition-all duration-500">
                  <motion.img 
                    layoutId={`img-${product.id}`} 
                    src={product.img} 
                    alt={product.title} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {e.target.style.display = 'none'}} 
                  />
                  
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                  {/* Vista Rápida Overlay */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm border border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-rose-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.43 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      <span className="text-[8px] uppercase tracking-widest font-bold text-[#2c2420]">Vista Rápida</span>
                  </div>
                </div>

                {/* Info del Patrón */}
                <div className="text-center flex flex-col gap-1.5">
                  <span className="text-[8px] md:text-[9px] uppercase tracking-[0.2em] text-rose-500 font-bold">
                    {product.category}
                  </span>
                  
                  {/* Estrellas */}
                  <div className="flex items-center justify-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3 h-3 text-amber-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>

                  <h3 className="text-sm md:text-base font-serif italic text-[#2c2420] font-bold truncate px-2 leading-tight">
                    {product.title.replace("Patrón PDF: ", "")}
                  </h3>

                  <div className="flex items-center justify-center gap-2 text-[9px] text-neutral-500 uppercase tracking-widest font-bold">
                    <span>{product.difficulty}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* LIGHTBOX COMPLETO ESTILO SHOPIFY */}
      <AnimatePresence>
        {selectedId && selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-10 overflow-y-auto"
            onClick={() => setSelectedId(null)}
          >
            {/* Botón CERRAR */}
            <button 
                className="absolute top-6 right-6 z-50 text-white hover:text-rose-300 transition-colors bg-[#2c2420]/40 rounded-full p-2"
                onClick={() => setSelectedId(null)}
                aria-label="Cerrar"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            {/* Botón ANTERIOR */}
            <button 
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-[#2c2420] hover:text-rose-400 bg-white/95 rounded-full p-3 shadow-md hover:scale-105 transition-all hidden md:block"
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"></path></svg>
            </button>

            {/* Botón SIGUIENTE */}
            <button 
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-[#2c2420] hover:text-rose-400 bg-white/95 rounded-full p-3 shadow-md hover:scale-105 transition-all hidden md:block"
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path></svg>
            </button>

            {/* CONTENEDOR PRINCIPAL */}
            <motion.div 
                className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row my-8"
                onClick={(e) => e.stopPropagation()} 
            >
                {/* IMAGEN IZQUIERDA */}
                <div className="w-full md:w-1/2 relative bg-[#f5f5f4] aspect-square md:aspect-auto min-h-[300px]">
                  <motion.img 
                      layoutId={`img-${selectedProduct.id}`} 
                      key={selectedProduct.id}
                      src={selectedProduct.img} 
                      alt={selectedProduct.title}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }} 
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-cover"
                  />
                  {selectedProduct.price && (
                    <div className="absolute top-4 left-4 bg-rose-500 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded shadow-sm">
                      PDF DIGITAL
                    </div>
                  )}
                </div>

                {/* INFO E-COMMERCE DERECHA */}
                <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto bg-white">
                  <div>
                    {/* Badge y Estrellas */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-rose-500">
                        {selectedProduct.category}
                      </span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                        ))}
                        <span className="text-[10px] text-neutral-500 font-bold font-sans ml-1">5.0 (18 valoraciones)</span>
                      </div>
                    </div>
                    
                    {/* Título */}
                    <h2 className="font-serif text-3xl text-[#2c2420] italic mb-4 font-bold leading-tight">
                      {selectedProduct.title}
                    </h2>
                    
                    {/* Precios con rebaja */}
                    {selectedProduct.price && (
                      <div className="flex items-baseline gap-3 mb-6 select-none">
                        <span className="text-3xl font-serif text-[#2c2420] font-bold">{selectedProduct.price}€</span>
                        <span className="text-base text-neutral-400 line-through font-medium">{(selectedProduct.price * 1.45).toFixed(2)}€</span>
                        <span className="bg-red-100 text-red-600 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ml-1">Descuento</span>
                      </div>
                    )}

                    {/* Descripción */}
                    <p className="text-xs text-neutral-500 leading-relaxed mb-6">
                      Diseños exclusivos probados y garantizados. Cada patrón incluye instrucciones paso a paso, diagrama de puntos detallado, lista completa de materiales y fotos de alta calidad del proceso para que tu resultado sea impecable.
                    </p>

                    {/* Tabla de Atributos */}
                    <div className="flex flex-col gap-2.5 mb-8 text-[11px] text-[#2c2420] font-bold">
                      <div className="flex justify-between border-b border-neutral-100 pb-2">
                        <span className="text-neutral-400">Dificultad</span>
                        <span className="uppercase tracking-widest">{selectedProduct.difficulty}</span>
                      </div>
                      <div className="flex justify-between border-b border-neutral-100 pb-2">
                        <span className="text-neutral-400">Formato de Archivo</span>
                        <span className="uppercase tracking-widest">PDF Digital Descargable</span>
                      </div>
                      <div className="flex justify-between border-b border-neutral-100 pb-2">
                        <span className="text-neutral-400">Explicaciones</span>
                        <span className="uppercase tracking-widest">Español / Inglés</span>
                      </div>
                    </div>
                  </div>

                  {/* Botón de compra y Confianza */}
                  <div>
                    {selectedProduct.price ? (
                      <a 
                        href={selectedProduct.checkout_url}
                        className="w-full block text-center bg-rose-500 hover:bg-[#2c2420] text-white font-bold uppercase tracking-[0.15em] text-xs py-4 rounded-full transition-all shadow-md active:scale-95 mb-6"
                      >
                        Comprar Patrón PDF
                      </a>
                    ) : (
                      <a 
                        href="#"
                        className="w-full block text-center bg-transparent border border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white font-bold uppercase tracking-[0.15em] text-xs py-4 rounded-full transition-colors mb-6"
                      >
                        Ver Patrón Gratis
                      </a>
                    )}

                    {/* Sello de pasarela segura */}
                    <div className="flex flex-col items-center gap-2 select-none">
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-bold">
                        ✓ Pago Seguro Garantizado
                      </span>
                      <div className="flex items-center justify-center gap-3 opacity-60 text-neutral-500 font-sans text-[10px] font-semibold">
                        <span>Visa</span>
                        <span>•</span>
                        <span>Mastercard</span>
                        <span>•</span>
                        <span>PayPal</span>
                        <span>•</span>
                        <span>Apple Pay</span>
                      </div>
                    </div>
                  </div>

                </div>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}