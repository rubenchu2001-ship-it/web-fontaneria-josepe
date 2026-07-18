/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Wrench, ShowerHead, Flame, Home, CheckCircle2, ArrowRight } from "lucide-react";

interface ServicesProps {
  onOpenBudgetModal: (serviceId: string) => void;
}

const SERVICES_DATA = [
  {
    id: "reparacion",
    title: "Reparaciones de Fontanería",
    icon: Wrench,
    iconBg: "bg-red-50 text-red-600 border-red-200",
    badge: "Urgencias 24h",
    shortDesc: "Solución de averías y escapes de agua críticos con carácter inmediato.",
    items: [
      "Fugas de agua en radiadores o generales",
      "Reparación de humedades y filtraciones",
      "Arreglo de grietas o rotura de tuberías",
      "Desatascos eficaces de desagües y fregaderos"
    ]
  },
  {
    id: "cocina_bano",
    title: "Baños y Cocinas",
    icon: ShowerHead,
    iconBg: "bg-blue-50 text-blue-600 border-blue-200",
    badge: "Artesanal",
    shortDesc: "Renovación, montaje de grifería y sanitarios de gama clásica y premium.",
    items: [
      "Instalación de sanitarios y inodoros modernos",
      "Montaje y saneamiento de grifos antiguos y monomandos",
      "Sustitución de lavabos y fregaderos",
      "Arreglo integral de cisternas que pierden agua"
    ]
  },
  {
    id: "termos",
    title: "Termos Eléctricos",
    icon: Flame,
    iconBg: "bg-amber-50 text-amber-600 border-amber-200",
    badge: "Especialistas",
    shortDesc: "Instalación y mantenimiento de los sistemas de agua caliente sanitaria.",
    items: [
      "Instalación rápida de termos eléctricos homologados",
      "Sustitución en el día de calderas y termos estropeados",
      "Mantenimiento preventivo de resistencias y cal",
      "Optimización de consumo eléctrico y presión"
    ]
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento General",
    icon: Home,
    iconBg: "bg-emerald-50 text-emerald-600 border-emerald-200",
    badge: "Garantizado",
    shortDesc: "Planes a medida de revisión periódica para tranquilidad de toda la vida.",
    items: [
      "Servicio especializado para Viviendas familiares",
      "Soporte completo para Comunidades de vecinos del Centro",
      "Mantenimiento técnico ágil en locales comerciales",
      "Informes técnicos y control preventivo de la cal"
    ]
  }
];

export default function Services({ onOpenBudgetModal }: ServicesProps) {
  return (
    <section id="servicios" className="py-20 md:py-24 bg-slate-50 relative scroll-mt-10">
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-100/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-amber-100/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#1b365d]/5 border-2 border-[#c5a059] text-[#1b365d] text-xs font-sans font-black tracking-widest uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
            Oficio Familiar y Garantía Premium
          </span>
          <h2 className="font-sans font-black text-slate-950 text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight">
            Nuestros Servicios de Fontanería
          </h2>
          <div className="w-20 h-1 bg-[#c5a059] mx-auto rounded-full" />
          <p className="text-gray-600 font-sans text-base sm:text-lg leading-relaxed">
            Atendemos cualquier tipo de trabajo con rapidez en Madrid Centro, desde un pequeño goteo de grifo en Lavapiés hasta el mantenimiento general de grandes comunidades de propietarios.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES_DATA.map((srv) => {
            const IconComponent = srv.icon;
            return (
              <div
                key={srv.id}
                className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200/80 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-[#c5a059]/40 flex flex-col justify-between group"
              >
                <div>
                  {/* Top line with Icon and badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`inline-flex p-3 rounded-xl border ${srv.iconBg} shadow-sm group-hover:scale-105 transition-transform`}>
                      <IconComponent className="w-7 h-7" />
                    </span>
                    <span className="text-[10px] font-sans font-black uppercase tracking-wider text-[#c5a059] bg-[#1b365d]/5 px-3 py-1 rounded-full border border-amber-500/10">
                      {srv.badge}
                    </span>
                  </div>

                  {/* Title and Short Description */}
                  <h3 className="text-xl md:text-2xl font-sans font-black text-slate-900 mb-3 leading-snug">
                    {srv.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                    {srv.shortDesc}
                  </p>

                  {/* Bullet Items */}
                  <div className="space-y-3 mb-8">
                    {srv.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-gray-700 text-sm md:text-base font-sans">
                        <CheckCircle2 className="w-4 h-4 text-[#c5a059] mt-0.5 flex-shrink-0" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive CTA to get a customized estimate */}
                <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-gray-400">
                    Soporte en Madrid Centro 24h
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => onOpenBudgetModal(srv.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-sans font-black text-[#1b365d] hover:text-[#c5a059] transition-colors focus:outline-none cursor-pointer group/btn"
                  >
                    <span>Pedir presupuesto</span>
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global summary card */}
        <div className="mt-16 bg-gradient-to-r from-[#1b365d] to-[#12243f] text-white rounded-2xl p-8 md:p-10 border-b-[4px] border-[#c5a059] shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-left">
            <h4 className="text-lg md:text-xl font-bold text-white">¿No encuentras el servicio exacto que necesitas?</h4>
            <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
              No te preocupes. Hemos resuelto miles de averías diferentes en nuestros años de experiencia. Describe tu problema en un momento y te daremos una respuesta rápida con tarifa clara antes de iniciar el trabajo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBudgetModal("reparacion")}
            className="w-full md:w-auto flex-shrink-0 bg-[#c5a059] hover:bg-[#b28e46] text-white font-black text-sm uppercase tracking-wider py-3.5 px-8 rounded-xl shadow-md transition-all cursor-pointer text-center"
          >
            Solicitar presupuesto detallado
          </button>
        </div>

      </div>
    </section>
  );
}
