/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { ArrowLeftRight } from "lucide-react";

// Importing the generated images for our comparison
import beforeImg from "../assets/images/calcified_old_tap_1780763531226.webp";
import afterImg from "../assets/images/premium_gold_faucet_1780763387611.webp";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section id="trabajos-realizados" className="py-20 md:py-24 bg-gradient-to-b from-white via-slate-50/60 to-white border-y border-slate-100 scroll-mt-10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#1b365d]/5 border-2 border-[#c5a059] text-[#1b365d] text-xs font-sans font-black tracking-widest uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
            Artesanos y Detallistas
          </span>
          <h2 className="font-sans font-black text-slate-950 text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight">
            Nuestros Trabajos Realizados
          </h2>
          <div className="w-20 h-1 bg-[#c8b36a] mx-auto rounded-full" />
          <p className="text-gray-600 font-sans text-base leading-relaxed">
            Nada habla mejor de un fontanero que el acabado de sus trabajos. Desliza el control para ver la diferencia entre una instalación obsoleta y nuestro servicio de diseño artesanal.
          </p>
        </div>

        {/* 1. INTERACTIVE BEFORE/AFTER SLIDER */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono bg-slate-100 p-2 rounded-lg border border-slate-200">
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#c8b36a]" />
              Arrastra el control central de izquierda a derecha
            </span>
          </div>

          <div
            ref={containerRef}
            className="relative h-[320px] md:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-100 select-none cursor-ew-resize"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* After Image (Always in full behind) */}
            <img
              src={afterImg}
              alt="Instalación de Grifo Gold después de la sustitución"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* After Tag */}
            <div className="absolute right-4 bottom-4 z-20 bg-emerald-600 text-white font-sans font-bold text-xs px-3 py-1.5 rounded-md shadow-md uppercase tracking-wider">
              Después (Instalación JOSEPE)
            </div>

            {/* Before Div (Cropped absolutely based on state) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden z-10"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={beforeImg}
                alt="Instalación calcificada deteriorada antes de reparación"
                loading="lazy"
                className="absolute inset-0 h-full object-cover pointer-events-none"
                style={{ width: containerRef.current?.offsetWidth || "100%", maxWidth: "none" }}
                referrerPolicy="no-referrer"
              />
              {/* Before Tag */}
              <div className="absolute left-4 bottom-4 z-20 bg-red-600/90 text-white font-sans font-bold text-xs px-3 py-1.5 rounded-md shadow-md uppercase tracking-wider whitespace-nowrap">
                Antes (Averiado/Calcificado)
              </div>
            </div>

            {/* Overlay Separator Line */}
            <div
              className="absolute inset-y-0 z-20 w-1 bg-[#c8b36a]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-12 -translate-x-[22px] w-12 h-24 rounded-full bg-[#14345a] border-[3px] border-[#c8b36a] flex items-center justify-center shadow-2xl">
                <div className="flex flex-col gap-1 text-[#c8b36a]">
                  <span className="text-[10px] font-bold tracking-tighter leading-none">←</span>
                  <span className="text-[10px] font-bold tracking-tighter leading-none">→</span>
                </div>
              </div>
            </div>

            {/* Clean badges of comparison */}
            <div className="absolute top-4 left-4 z-20 bg-[#14345a]/95 text-white py-1 px-2.5 rounded text-[11px] font-bold uppercase border border-[#c8b36a]/30">
              Sustitución de Grifería
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

