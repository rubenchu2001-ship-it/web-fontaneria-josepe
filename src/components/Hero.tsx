/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Phone, CheckCircle, MessageSquareShare, MapPin } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "../data/business";

// Importing the generated hero image assets
import plumberHeroImg from "../assets/images/plumber_hero_madrid_1780763371586.webp";

interface HeroProps {
  onOpenBudgetModal: () => void;
}

export default function Hero({ onOpenBudgetModal }: HeroProps) {
  const whatsappPreFilledUrl = () => {
    const text = `¡Hola! He visto vuestra web de ${BUSINESS.name} en Madrid Centro. Me gustaría solicitar presupuestos e información sobre vuestros servicios de fontanería.`;
    return buildWhatsAppUrl(text);
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] md:min-h-[92vh] flex items-center pt-24 md:pt-28 pb-16 overflow-hidden bg-slate-900"
    >
      {/* Background Plumber Image with Navy Blue Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={plumberHeroImg}
          alt="Fontanero profesional en Madrid Centro trabajando en taller"
          width={1376}
          height={768}
          className="w-full h-full object-cover object-center scale-102 filter brightness-[0.38] contrast-[1.05]"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14345a]/95 via-[#14345a]/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-slate-950 to-transparent" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-4 md:mt-8">
        <div className="max-w-4xl text-left space-y-6">
          
          {/* SEO and Localization Tags */}
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 p-1 pr-3 rounded-full bg-amber-500/5 border border-[#c8b36a]/30 text-amber-300 text-xs font-sans font-medium hover:border-[#c8b36a]/50 transition-colors duration-300">
            <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-400 font-bold px-3 py-1 rounded-full shadow-sm text-xs tracking-wider uppercase">
              <MapPin className="w-3.5 h-3.5 text-[#c8b36a]" />
              Madrid Centro
            </span>
            <span className="text-[11px] text-gray-300 font-medium">
              Barrio de las letras • La Latina • Zona de las Cortes • Embajadores
            </span>
          </div>

          {/* Main Catchy Title */}
          <h1 className="font-sans font-black text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] uppercase">
            Fontaneros profesionales en el <span className="text-[#c8b36a] block sm:inline">centro de Madrid</span>
          </h1>

          {/* Subheading describing high trust and confidence */}
          <p className="text-amber-50/95 text-lg sm:text-xl md:text-2xl font-serif italic font-medium leading-relaxed tracking-wide max-w-3xl border-l-[3px] border-[#c8b36a] pl-5 py-2">
            Reparaciones, instalaciones y mantenimiento de fontanería con la confianza de toda una vida. Oficio artesanal y respuesta garantizada en menos de 40 minutos en Lavapiés y alrededores.
          </p>

          {/* Experience trust checkmarks */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-2 gap-x-4 pt-1">
            {[
              "Atención directa sin intermediarios",
              "Presupuesto cerrado transparente",
              "Garantía oficial por escrito",
            ].map((benefit) => (
              <div key={benefit} className="flex items-center gap-2 text-white/95 text-xs sm:text-sm font-medium">
                <CheckCircle className="w-4 h-4 text-[#c8b36a] flex-shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* Direct call & whatsapp actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href={`tel:${BUSINESS.phoneMobile}`}
              className="flex items-center justify-center gap-3 bg-white text-[#14345a] hover:bg-[#c8b36a] hover:text-slate-950 font-black px-7 py-4 rounded-xl shadow-2xl transition-all duration-300 text-sm uppercase tracking-wider border-b-4 border-gray-300 hover:border-amber-700 cursor-pointer"
              id="hero-call-now"
            >
              <Phone className="w-4.5 h-4.5 text-amber-600 group-hover:text-slate-950" />
              <span>Llamar ahora</span>
            </a>

            <a
              href={whatsappPreFilledUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1eba54] text-white font-black px-7 py-4 rounded-xl shadow-2xl transition-all duration-300 text-sm uppercase tracking-wider border-b-4 border-green-700 cursor-pointer"
              id="hero-whatsapp"
            >
              <MessageSquareShare className="w-4.5 h-4.5 text-white animate-pulse" />
              <span>WhatsApp Presupuesto</span>
            </a>
          </div>

          {/* Office of trust line */}
          <p className="text-[11px] text-gray-400 font-mono italic">
            📍 {BUSINESS.address.street} • Horario Especial Lavapiés/Embajadores
          </p>
        </div>
      </div>
    </section>
  );
}
