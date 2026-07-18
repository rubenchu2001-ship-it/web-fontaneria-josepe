/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CheckCircle, ShieldCheck, HeartHandshake, User, Trophy, Sparkles, MapPin, Scale } from "lucide-react";

const BENEFITS = [
  {
    icon: User,
    title: "Atención personalizada",
    desc: "Hablamos de tú a tú. Te atiende Josepe o un fontanero oficial de confianza de nuestro taller habitual, no un comercial externo ni una centralita automática."
  },
  {
    icon: Trophy,
    title: "Experiencia profesional",
    desc: "Dominamos tanto la fontanería clásica con soldaduras tradicionales como las nuevas tecnologías de climatización, termos autorizados y tuberías multicapa."
  },
  {
    icon: Sparkles,
    title: "Trabajo limpio y garantizado",
    desc: "Cuidamos tu hogar. Usamos protectores de calzado de un solo uso, recogemos y limpiamos el área al terminar el trabajo. Garantía por escrito en cada factura."
  },
  {
    icon: MapPin,
    title: "Servicio en Madrid Centro",
    desc: "Al estar en Calle de la Torrecilla del Leal, nos personamos en menos de 45 minutos en Lavapiés, Atocha, La Latina, Embajadores o el Barrio de las Letras ante cualquier emergencia."
  },
  {
    icon: Scale,
    title: "Presupuesto transparente",
    desc: "Tarifas honestas conocidas antes de iniciar la reparación. En caso de variaciones imprevistas, te informamos y acordamos la alternativa óptima."
  }
];

export default function WhyUs() {
  return (
    <section className="py-20 md:py-24 bg-slate-50 relative overflow-hidden">
      {/* Visual styling details */}
      <div className="absolute top-1/2 left-0 w-36 h-36 bg-[#c8b36a]/5 blur-2xl rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#1b365d]/5 border-2 border-[#c5a059] text-[#1b365d] text-xs font-sans font-black tracking-widest uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
            Nuestros Valores Claros
          </span>
          <h2 className="font-sans font-black text-slate-950 text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight">
            ¿Por qué elegirnos frente a otros?
          </h2>
          <div className="w-20 h-1 bg-[#c8b36a] mx-auto rounded-full" />
          <p className="text-gray-600 font-sans text-base leading-relaxed">
            Unimos la seriedad de la empresa tradicional comprometida con su barrio y la agilidad de los servicios premium modernos. Te ofrecemos garantías reales.
          </p>
        </div>

        {/* Bento-like visual list of benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-center">
          {BENEFITS.map((b, idx) => {
            const Icon = b.icon;
            // The 4th or 5th items can expand to fill spacing beautifully
            const isFullOnLarge = idx === 3 || idx === 4;
            return (
              <div
                key={b.title}
                className={`bg-white border border-slate-200 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-[#c8b36a]/30 transition-all duration-300 relative overflow-hidden group flex flex-col gap-4 ${
                  isFullOnLarge ? "lg:col-span-1" : ""
                }`}
              >
                {/* Visual number tag in background of card */}
                <div className="absolute -top-6 -right-6 text-slate-100 font-sans font-black text-7xl select-none group-hover:text-slate-200/50 transition-colors">
                  0{idx + 1}
                </div>

                {/* Decorative gold accent bar */}
                <div className="w-12 h-1 bg-[#c8b36a] rounded-full group-hover:w-20 transition-all duration-300" />

                {/* Header icon and title */}
                <div className="flex items-center gap-3">
                  <span className="p-3 bg-[#14345a]/5 text-[#14345a] rounded-xl border border-[#14345a]/10">
                    <Icon className="w-5 h-5 text-[#c8b36a]" />
                  </span>
                  <h3 className="font-sans font-bold text-[#14345a] text-lg">
                    {b.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed mt-2 relative z-10">
                  {b.desc}
                </p>

                {/* Checkmark indicator bottom */}
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs text-emerald-600 font-semibold uppercase">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Compromiso de Taller</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic customer success badge banner */}
        <div className="mt-16 bg-[#14345a] text-white p-6 rounded-2xl border-[2px] border-[#c8b36a] flex flex-wrap justify-around items-center gap-6 text-center select-none shadow-lg">
          <div className="space-y-1">
            <span className="block text-2xl">🛡️</span>
            <span className="block font-sans font-bold text-sm text-yellow-300">Seguro R. Civil</span>
            <span className="block text-[11px] text-gray-300 font-mono">Cobertura hasta 300.000€</span>
          </div>
          <div className="w-[1.5px] h-10 bg-white/10 hidden md:block" />
          <div className="space-y-1">
            <span className="block text-2xl">📜</span>
            <span className="block font-sans font-bold text-sm text-yellow-300"> Carnet Autorizado</span>
            <span className="block text-[11px] text-gray-300 font-mono">Instalador Oficial Homologado</span>
          </div>
          <div className="w-[1.5px] h-10 bg-white/10 hidden md:block" />
          <div className="space-y-1">
            <span className="block text-2xl">🌱</span>
            <span className="block font-sans font-bold text-sm text-yellow-300">Materiales Ecológicos</span>
            <span className="block text-[11px] text-gray-300 font-mono">Cobre sin plomo y polietileno</span>
          </div>
        </div>

      </div>
    </section>
  );
}
