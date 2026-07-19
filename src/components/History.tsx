/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { History as HistoryIcon, ShieldAlert, Award, Star } from "lucide-react";
import copperPipesImg from "../assets/images/copper_pipes_background_1780767953291.webp";

export default function History() {
  return (
    <section id="sobre-nosotros" className="py-20 md:py-24 bg-slate-950 relative overflow-hidden scroll-mt-10">
      {/* Background copper pipes pattern of high craftsmanship */}
      <div className="absolute inset-0 opacity-[0.06] mix-blend-screen pointer-events-none z-0" aria-hidden="true">
        <img
          src={copperPipesImg}
          alt=""
          width={900}
          height={502}
          loading="lazy"
          className="w-full h-full object-cover filter brightness-75 contrast-125"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Golden concentric circles mimicking the corporate badge design */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-[#c8b36a]/10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual: Traditional Madrid Tile Aesthetics */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative bg-slate-900 border-2 border-[#c8b36a] p-8 rounded-2xl shadow-2xl max-w-md mx-auto overflow-hidden">
              {/* Radial gradient backing */}
              <div className="absolute inset-0 bg-radial-gradient from-[#14345a]/40 to-transparent" />
              
              {/* Traditional Ceramic Street-Sign design (Placa de calle tradicional de Lavapiés) */}
              <div className="relative z-10 border-4 border-[#c8b36a]/40 p-6 md:p-8 rounded-xl bg-slate-950 text-center space-y-4 md:space-y-5">
                <div className="inline-flex py-1 px-4 bg-amber-500/10 border border-[#c8b36a] text-amber-300 text-xs font-mono rounded-full uppercase tracking-widest">
                  MADRID CASTIZO
                </div>
                
                {/* Traditional sign text */}
                <h3 className="font-serif font-black text-white text-3xl sm:text-4xl uppercase tracking-tighter leading-none pt-2">
                  Calle de la
                </h3>
                <h4 className="font-serif font-black text-[#c8b36a] text-4xl sm:text-5xl uppercase tracking-tight leading-none">
                  Torrecilla
                </h4>
                <div className="text-gray-200 text-lg sm:text-3xl font-serif italic tracking-wide font-black">del Leal, 2</div>
                
                <div className="w-24 h-[2px] bg-[#c8b36a]/40 mx-auto my-3" />
                
                <p className="text-gray-300 font-sans text-xs sm:text-sm uppercase tracking-widest font-medium">
                  Taller Tradicional • Desde hace décadas
                </p>
                <p className="text-gray-400 text-xs sm:text-sm italic font-sans leading-relaxed">
                  "En el portal número dos, junto al olor del café y los soportales clásicos, se forjó nuestra palabra de honor."
                </p>
              </div>

              {/* Little stats grid */}
              <div className="relative z-10 grid grid-cols-2 gap-4 mt-6 text-center border-t border-white/10 pt-6">
                <div>
                  <span className="block text-3xl sm:text-4xl font-sans font-black text-[#c8b36a]">25+</span>
                  <span className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider font-mono">Años de oficio</span>
                </div>
                <div>
                  <span className="block text-3xl sm:text-4xl font-sans font-black text-[#c8b36a]">15.000+</span>
                  <span className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider font-mono">Averías resueltas</span>
                </div>
              </div>

            </div>
          </div>

          {/* Historical Narrative Text */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 text-white text-left">
            <span className="inline-flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/10 py-1.5 px-3 rounded-full border border-[#c8b36a]/30 uppercase font-mono tracking-wider">
              <HistoryIcon className="w-3.5 h-3.5 text-[#c8b36a]" />
              Historia y Compromiso
            </span>

            <h2 className="font-sans font-black text-white text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight leading-snug">
              Un taller de fontanería de confianza en el corazón de Madrid
            </h2>

            <div className="w-20 h-1 bg-[#c8b36a] rounded-full" />

            <div className="space-y-4 text-gray-300 font-sans text-sm md:text-base leading-relaxed">
              <p>
                Durante años, <strong>Fontanería Josepe</strong> ha formado parte del día a día de vecinos, comercios y comunidades del centro de Madrid, ofreciendo soluciones de fontanería con un trato cercano, profesional y de confianza.
              </p>
              <div className="p-4 my-3 rounded-xl bg-amber-500/10 border-l-4 border-amber-500 text-white font-medium text-sm md:text-base leading-relaxed shadow-sm">
                Al frente del taller está <strong className="text-amber-400">José Pedro Fernández</strong>, manteniendo la misma esencia de siempre: <span className="text-amber-400 font-bold underline decoration-amber-500/40 underline-offset-4">el mismo oficio y los mismos fontaneros</span>, la misma experiencia y el compromiso de siempre con el trabajo bien hecho.
              </div>
              <p>
                Nuestra historia continúa en el barrio de Lavapiés, donde generaciones de profesionales han trabajado con dedicación y respeto por un oficio de toda la vida. Conservamos los valores tradicionales de la fontanería —seriedad, cercanía y atención personalizada— incorporando nuevas herramientas y técnicas para ofrecer un servicio más rápido, preciso y eficiente.
              </p>
              <p>
                No somos una gran franquicia ni una empresa impersonal. Cuando nos llamas, hablas directamente con profesionales que conocen el oficio y se preocupan por cada reparación como si fuera para su propia casa.
              </p>
              <p className="text-amber-400 font-serif italic text-lg md:text-xl leading-relaxed border-l-4 border-amber-500 pl-4 py-1 mt-6 font-medium">
                "Para nosotros, un buen trabajo no termina al solucionar una avería: termina cuando nuestros clientes quedan tranquilos y satisfechos."
              </p>
            </div>

            {/* Core Values badges */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <span className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                  <Star className="w-4 h-4" />
                </span>
                <div>
                  <h5 className="font-bold text-white text-sm">Oficio de Taller</h5>
                  <p className="text-gray-400 text-xs mt-1">Soldadura limpia, roscado preciso y materiales de primera calidad.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <span className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <h5 className="font-bold text-white text-sm">Orgullo Madrileño</h5>
                  <p className="text-gray-400 text-xs mt-1">Especialistas en las fincas clásicas de todo Madrid Centro: Lavapiés, La Latina, Barrio de las Letras (Cortes), Sol, Palacio, Malasaña, Justicia y Chueca.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
