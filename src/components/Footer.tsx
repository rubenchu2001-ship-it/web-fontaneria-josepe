/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, MapPin, Clock, ShieldAlert, ArrowUpCircle, Heart } from "lucide-react";

interface FooterProps {
  onOpenPolicy: (policy: "cookies" | "privacidad" | "aviso") => void;
}

export default function Footer({ onOpenPolicy }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0f1d35] text-white pt-16 pb-8 border-t-2 border-[#c8b36a]/40 relative z-30">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          
          {/* Logo and short brand slogan */}
          <div className="md:col-span-4 space-y-6 flex flex-col justify-start items-start text-left">
            {/* Brand typography */}
            <div className="flex flex-col text-left select-none mb-4">
              <span className="font-serif italic text-white text-sm font-normal tracking-wide leading-none">
                Fontanería
              </span>
              <span className="font-sans font-black text-[#c8b36a] text-3xl uppercase tracking-wider leading-none mt-1.5 shadow-sm">
                Josepe
              </span>
            </div>
            
            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              Tu taller de fontanería familiar de toda la vida en el madrileño barrio de Lavapiés. Comprometidos con el trabajo profesional, la honradez y un presupuesto sin sorpresas.
            </p>
            
            <p className="text-[10px] text-gray-500 font-mono">
              © {new Date().getFullYear()} Fontanería JOSEPE S.L. Todos los derechos reservados.
            </p>
          </div>

          {/* Quick links to Services */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="text-sm font-sans font-black uppercase text-[#c8b36a] tracking-wider">
              Nuestros Servicios
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-sans">
              <li>
                <a href="#servicios" className="hover:text-amber-300 transition-colors">
                  🔧 Reparaciones de Fontanería
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-amber-300 transition-colors">
                  🚿 Baños y Cocinas (Grifos, WC)
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-amber-300 transition-colors">
                  🔥 Termos Eléctricos y Calderas
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-amber-300 transition-colors">
                  🏠 Mantenimientos de Comunidades
                </a>
              </li>
            </ul>
          </div>

          {/* Business Schedule / opening hours */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="text-sm font-sans font-black uppercase text-[#c5a059] tracking-wider">
              Horario del Taller
            </h4>
            <div className="text-xs text-gray-400 space-y-2 leading-relaxed">
              <p className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                <span><strong>Lunes a Viernes:</strong><br />9:00 – 18:00</span>
              </p>
              <p className="flex items-center gap-1.5 text-amber-300 bg-amber-500/10 p-2 rounded border border-[#c5a059]/20">
                <span className="text-xs">🚨</span>
                <span><strong>Urgencias 24h:</strong><br />Atención telefónica directa todos los días en el Centro.</span>
              </p>
            </div>
          </div>

          {/* Main Contact fields */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="text-sm font-sans font-black uppercase text-[#c5a059] tracking-wider">
              Oficina y Dirección
            </h4>
            <div className="text-xs text-gray-400 space-y-3">
              <p className="flex items-start gap-2 leading-snug">
                <MapPin className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                <span>
                  Calle de la Torrecilla del Leal, 2 LOCAL<br />
                  Centro, Lavapiés<br />
                  28012 Madrid
                </span>
              </p>
              
              <div className="space-y-1.5 pt-1">
                <a href="tel:607696133" className="flex items-center gap-2 hover:text-[#c8b36a] transition-colors font-mono">
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  <span><strong>607 696 133</strong> (Móvil)</span>
                </a>
                <a href="tel:915061951" className="flex items-center gap-2 hover:text-[#c8b36a] transition-colors font-mono">
                  <Phone className="w-3.5 h-3.5 text-[#c8b36a]" />
                  <span><strong>91 506 19 51</strong> (Fijo)</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Legal disclosures and Scroll-to-Top Area */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-400">
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-4 font-sans">
            <button
              onClick={() => onOpenPolicy("privacidad")}
              type="button"
              className="hover:text-amber-300 transition-colors cursor-pointer focus:outline-none"
            >
              Política de Privacidad
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenPolicy("cookies")}
              type="button"
              className="hover:text-amber-300 transition-colors cursor-pointer focus:outline-none"
            >
              Política de Cookies
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenPolicy("aviso")}
              type="button"
              className="hover:text-amber-300 transition-colors cursor-pointer focus:outline-none"
            >
              Aviso Legal
            </button>
            <span className="hidden lg:inline">•</span>
            <span className="text-gray-500 font-mono tracking-wider hidden lg:inline">
              SEO: Fontanero Lavapiés • Atocha • Sol
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-400">
              Hecho con <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> para vecinos de Madrid
            </span>
            
            <button
              onClick={scrollToTop}
              type="button"
              className="p-1 px-2.5 rounded bg-white/5 hover:bg-white/10 hover:text-white transition-colors flex items-center gap-1 cursor-pointer select-none border border-white/10 text-xs"
              aria-label="Subir arriba"
            >
              <ArrowUpCircle className="w-4 h-4 text-amber-500" />
              <span>Subir</span>
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}
