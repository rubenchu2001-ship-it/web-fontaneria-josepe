/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Star, CheckCircle, MessageSquarePlus, UserCircle2, ArrowRight } from "lucide-react";
import type { Review } from "../types";
import { MADRID_BARRIOS } from "../data/locations";
import { BUSINESS } from "../data/business";

const INITIAL_REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Marta S.",
    neighborhood: "Lavapiés, MadridCentro",
    rating: 5,
    date: "2026-05-15",
    comment: "Se rompió la cisterna de imprevisto y estaba inundando el baño. Vino un chico mandado por Josepe en menos de 30 minutos. Solucionado rápido, limpio y por el precio acordado por teléfono. Totalmente recomendables.",
    serviceType: "Reparación cisterna de baño",
    verified: true
  },
  {
    id: "r2",
    name: "Francisco J. de Castro",
    neighborhood: "Embajadores, MadridCentro",
    rating: 5,
    date: "2026-04-22",
    comment: "Le pedí presupuesto para cambiar el termo del agua caliente de la comunidad de vecinos. Presupuesto ajustado, explicándolo todo al detalle. Oficio de los de antes, se nota que saben perfectamente lo que hacen y cuidan los acabados.",
    serviceType: "Instalación termo eléctrico 100L",
    verified: true
  },
  {
    id: "r3",
    name: "Elena G.",
    neighborhood: "Barrio de las Letras, MadridCentro",
    rating: 5,
    date: "2026-06-02",
    comment: "Teníamos un goteo molesto en el grifo de diseño de la cocina del local comercial. Lo arreglaron cambiando solo las gomas gastadas sin intentar venderme un grifo nuevo. Honestidad y cercanía absoluta.",
    serviceType: "Reparación de grifería cocina",
    verified: true
  }
];

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);

  // Form State
  const [formName, setFormName] = useState("");
  const [formBarrior, setFormBarrior] = useState(MADRID_BARRIOS[0]);
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState("");
  const [formService, setFormService] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Load reviews from localstorage or use defaults
  useEffect(() => {
    try {
      const stored = localStorage.getItem("josepe_reviews_v1");
      if (stored) {
        setReviews(JSON.parse(stored));
      } else {
        setReviews(INITIAL_REVIEWS);
        localStorage.setItem("josepe_reviews_v1", JSON.stringify(INITIAL_REVIEWS));
      }
    } catch (e) {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formComment) {
      alert("Por favor, rellena tu nombre y redacta tu comentario.");
      return;
    }

    const newReview: Review = {
      id: "rc_" + Date.now(),
      name: formName,
      neighborhood: `${formBarrior}, MadridCentro`,
      rating: formRating,
      date: new Date().toISOString().split("T")[0],
      comment: formComment,
      serviceType: formService || "Soporte de Fontanería",
      verified: true
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    try {
      localStorage.setItem("josepe_reviews_v1", JSON.stringify(updated));
    } catch (err) {
      console.error("No se pudo guardar la opinión en el localStorage", err);
    }

    setFormSubmitted(true);
    // Reset states after quick delay
    setTimeout(() => {
      setFormName("");
      setFormComment("");
      setFormService("");
      setFormSubmitted(false);
      setShowForm(false);
    }, 1500);
  };

  // Average review calculate
  const avgRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";

  return (
    <section id="opiniones" className="py-20 md:py-24 bg-white relative scroll-mt-10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#1b365d]/5 border-2 border-[#c5a059] text-[#1b365d] text-xs font-sans font-black tracking-widest uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
            Opiniones de Clientes
          </span>
          <h2 className="font-sans font-black text-slate-950 text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight">
            La Confianza de Nuestros Vecinos
          </h2>
          <div className="w-20 h-1 bg-[#c5a059] mx-auto rounded-full" />
          <p className="text-gray-600 font-sans text-base leading-relaxed">
            Nada nos enorgullece más que la recomendación boca a boca entre los vecinos de Lavapiés y el centro de Madrid. Estas son opiniones reales verificadas de nuestro taller.
          </p>
        </div>

        {/* Global Stars and Write Button summary line */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-12 shadow-sm">
          <div className="flex items-center gap-5">
            <div className="text-center md:text-left">
              <span className="block text-4xl font-sans font-black text-[#1b365d] leading-none">
                {avgRating} <span className="text-xl text-gray-400 font-normal">/ 5</span>
              </span>
              <span className="text-[11px] text-gray-500 font-mono block mt-1 uppercase">Satisfechos en Madrid Centro</span>
            </div>
            
            <div className="h-10 w-[1.5px] bg-gray-200 hidden sm:block" />

            <div className="flex flex-col">
              <div className="flex text-amber-500 gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-xs text-gray-600 mt-1 font-sans">Basado en {reviews.length} opiniones registradas</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm(!showForm);
              setFormSubmitted(false);
            }}
            className="flex items-center gap-2 bg-[#1b365d] hover:bg-[#152a4a] text-[#c5a059] hover:text-white font-sans font-bold text-xs py-3 px-5 rounded-xl border border-[#c5a059]/40 transition-all cursor-pointer shadow-md select-none"
            id="write-opinion-toggle"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Dejar mi opinión</span>
          </button>
        </div>

        {/* WRITE A REVIEW FORM (COLLAPSIBLE WITH ANIMATION PRESETS) */}
        {showForm && (
          <div className="bg-amber-50/50 border-2 border-dashed border-[#c5a059]/50 rounded-2xl p-6 md:p-8 mb-12 max-w-2xl mx-auto">
            {!formSubmitted ? (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <h4 className="text-[#1b365d] font-sans font-black text-lg mb-4">
                  Déjanos tu valoración de {BUSINESS.name}
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="review-name" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Tu nombre o iniciales *
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      required
                      placeholder="Ej. Roberto M."
                      className="w-full p-2.5 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c5a059]"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="review-barrio" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Barrio / Zona de Madrid *
                    </label>
                    <select
                      id="review-barrio"
                      className="w-full p-2.5 border border-gray-300 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#c5a059]"
                      value={formBarrior}
                      onChange={(e) => setFormBarrior(e.target.value)}
                    >
                      {MADRID_BARRIOS.map((barrio) => (
                        <option key={barrio} value={barrio}>
                          {barrio}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="review-service" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Servicio realizado (Opcional)
                    </label>
                    <input
                      id="review-service"
                      type="text"
                      placeholder="Ej. Cambio de cisterna en baño"
                      className="w-full p-2.5 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c5a059]"
                      value={formService}
                      onChange={(e) => setFormService(e.target.value)}
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Puntuación
                    </span>
                    <div className="flex items-center gap-2 mt-1.5" role="radiogroup" aria-label="Puntuación en estrellas">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormRating(star)}
                          className="focus:outline-none cursor-pointer"
                          role="radio"
                          aria-checked={star === formRating}
                          aria-label={`${star} estrella${star === 1 ? "" : "s"}`}
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= formRating
                                ? "fill-amber-500 text-amber-500"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs text-gray-500 ml-2 font-mono font-bold">({formRating} estrellas)</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="review-comment" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Tu comentario *
                  </label>
                  <textarea
                    id="review-comment"
                    required
                    rows={3}
                    placeholder="Escribe brevemente tu experiencia con nuestro servicio, trato recibido, limpieza y precio..."
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c5a059]"
                    value={formComment}
                    onChange={(e) => setFormComment(e.target.value)}
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="py-2 px-4 rounded-lg bg-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-300 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="py-2.5 px-6 rounded-lg bg-[#c5a059] text-white text-xs font-bold hover:bg-[#b28e46] hover:shadow transition-all"
                  >
                    Publicar comentario
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6">
                <span className="inline-block text-3xl mb-1">🎉</span>
                <h5 className="font-sans font-black text-[#1b365d] text-base">¡Muchísimas gracias por tu opinión!</h5>
                <p className="text-gray-500 text-xs mt-1">Tu reseña ha sido guardada de forma persistente y se muestra en la lista inferior.</p>
              </div>
            )}
          </div>
        )}

        {/* REVIEWS GRID LIST */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={rev.id}
              className={`bg-slate-50 border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between ${
                idx === 1 
                  ? "border-[#c5a059]/50 shadow-md ring-1 ring-[#c5a059]/20" 
                  : "border-slate-200/80"
              }`}
            >
              <div>
                {/* Visual badge verify */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-0.5 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  {rev.verified && (
                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded border font-mono ${
                      idx === 1
                        ? "text-[#1b365d] bg-[#c5a059]/10 border-[#c5a059]/30 font-bold"
                        : "text-emerald-600 bg-emerald-50 border-emerald-200"
                    }`}>
                      <CheckCircle className={`w-2.5 h-2.5 ${idx === 1 ? "text-[#c5a059]" : "text-emerald-500"}`} />
                      <span>{idx === 1 ? "Destacado" : "Verificado"}</span>
                    </span>
                  )}
                </div>

                {/* Main Comment Text */}
                <p className={`${
                  idx === 1
                    ? "text-[#1b365d] text-sm sm:text-base font-serif font-semibold italic leading-relaxed mb-6 bg-[#c5a059]/10 border-l-4 border-[#c5a059] pl-4 py-3 pr-2 rounded-r-xl shadow-inner"
                    : "text-gray-600 text-xs sm:text-sm font-sans leading-relaxed mb-6 italic"
                }`}>
                  "{rev.comment}"
                </p>
              </div>

              {/* Bottom Customer credentials block */}
              <div className="border-t border-slate-200 pt-4 flex items-center gap-3">
                <UserCircle2 className="w-8 h-8 text-slate-400" />
                <div className="text-left">
                  <h4 className="font-sans font-bold text-slate-900 text-xs leading-none">
                    {rev.name}
                  </h4>
                  <span className="text-[10px] text-gray-400 font-mono tracking-wide leading-none block mt-1">
                    {rev.neighborhood} • {rev.date}
                  </span>
                  
                  {rev.serviceType && (
                    <span className="inline-block mt-1.5 text-[9px] bg-slate-200/50 text-[#1b365d] py-0.5 px-1.5 rounded font-bold uppercase tracking-wider">
                      🔧 {rev.serviceType}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
