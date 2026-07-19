/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, MapPin, Send, HelpCircle, CheckCircle2, MessageSquarePlus } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "../data/business";
import { sendLeadEmail, isEmailConfigured } from "../lib/emailjs";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("reparacion");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Por favor, introduce tu nombre y un móvil de contacto.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await sendLeadEmail({
        from_name: name,
        from_phone: phone,
        service,
        message: message || "Sin detalles adicionales",
        source: "Formulario de contacto",
      });
      setSent(true);
      setName("");
      setPhone("");
      setMessage("");
    } catch (err) {
      console.error("No se pudo enviar el email de contacto", err);
      setError(
        "No hemos podido enviar tu mensaje por la web. Por favor, escríbenos por WhatsApp o llámanos directamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWhatsAppPrefilled = () => {
    const body = `¡Hola! Me pongo en contacto a través de la web para una consulta de fontanería:
*Nombre:* ${name || "Cliente"}
*Teléfono:* ${phone || "Pendiente"}
*Servicio estimado:* ${service}
*Mensaje:* "${message || "Soporte general"}"`;
    return buildWhatsAppUrl(body);
  };

  return (
    <section id="contacto" className="py-20 md:py-24 bg-slate-50 relative scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#1b365d]/5 border-2 border-[#c5a059] text-[#1b365d] text-xs font-sans font-black tracking-widest uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
            Atención Inmediata
          </span>
          <h2 className="font-sans font-black text-slate-950 text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight">
            Contacto y Presupuesto
          </h2>
          <div className="w-20 h-1 bg-[#c8b36a] mx-auto rounded-full" />
          <p className="text-gray-600 font-sans text-base leading-relaxed">
            ¿Tienes una fuga urgente, quieres reformar tu baño o necesitas solucionar una avería? Escríbenos o llámanos directamente por teléfono. ¡Hablamos en el acto!
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT: Complete structured form + contact cards */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm flex flex-col justify-between">
            
            {sent ? (
              <div className="text-center py-12 space-y-4 flex-1 flex flex-col justify-center">
                <span className="inline-flex text-emerald-500 bg-emerald-50 p-4 rounded-full border border-emerald-200 mx-auto">
                  <CheckCircle2 className="w-14 h-14" />
                </span>
                <h3 className="font-sans font-black text-slate-900 text-xl">
                  ¡Mensaje enviado con éxito!
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Muchas gracias por confiar en {BUSINESS.name}. Hemos registrado tu consulta técnica. Nos pondremos en contacto contigo en los próximos 15-30 minutos.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 inline-flex text-xs bg-slate-800 text-white font-bold p-3 px-6 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  Regresar al formulario
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 flex-1">
                <h3 className="text-lg font-sans font-bold text-[#14345a] mb-4">
                  Escríbenos tu consulta
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Tu nombre completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Ej: Manuel García"
                      className="w-full p-3 border border-gray-300 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c8b36a]"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Teléfono de contacto *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="Ej: 607 696 133"
                      className="w-full p-3 border border-gray-300 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c8b36a] font-mono"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Servicio Requerido
                  </label>
                  <select
                    id="contact-service"
                    className="w-full p-3 border border-gray-300 bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#c8b36a]"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="reparacion">🔧 Reparaciones urgentes de fontanería</option>
                    <option value="bano_cocina">🚿 Instalación en Baños y Cocinas (grifos, wc)</option>
                    <option value="termo">🔥 Reparación / Sustitución de Termos Eléctricos</option>
                    <option value="mantenimiento">🏠 Mantenimientos periódicos de fincas</option>
                    <option value="otros">❓ Otro tipo de consulta de fontanería</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Describe tu necesidad o avería
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="Escribe aquí los detalles del problema. Si tienes prisa, puedes llamarnos a cualquiera de nuestros números directos."
                    className="w-full p-3 border border-gray-300 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c8b36a]"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-2.5">
                    {error}
                  </p>
                )}

                {/* Interactive triggers */}
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#14345a] hover:bg-[#12243f] text-[#c8b36a] hover:text-white font-sans font-bold p-3 px-6 rounded-xl transition-all shadow-md text-xs uppercase cursor-pointer text-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Enviando..." : "Enviar por la Web ✓"}
                  </button>

                  <a
                    href={getWhatsAppPrefilled()}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#25D366] hover:bg-[#1eba54] text-white font-sans font-black p-3 px-6 rounded-xl transition-all shadow-md text-xs uppercase cursor-pointer text-center flex items-center justify-center gap-2"
                  >
                    <span>Enviar por WhatsApp</span>
                    <span>💬</span>
                  </a>
                </div>
              </form>
            )}

            {/* Quick dial tiles */}
            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={`tel:${BUSINESS.phoneMobile}`}
                className="p-3.5 bg-slate-50 hover:bg-amber-500/10 rounded-xl border border-slate-200 hover:border-[#c8b36a]/40 flex items-center gap-3 transition-colors text-left"
              >
                <span className="p-2.5 bg-[#c8b36a]/10 text-[#c8b36a] rounded-lg">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase font-mono leading-none">Móvil Urgente</span>
                  <span className="text-sm font-sans font-black text-slate-800 leading-none mt-1.5 block">
                    {BUSINESS.phoneMobileDisplay}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${BUSINESS.phoneLandline}`}
                className="p-3.5 bg-slate-50 hover:bg-[#14345a]/5 rounded-xl border border-slate-200 hover:border-[#14345a]/30 flex items-center gap-3 transition-colors text-left"
              >
                <span className="p-2.5 bg-[#14345a]/10 text-[#14345a] rounded-lg">
                  ☎
                </span>
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase font-mono leading-none">Teléfono Taller</span>
                  <span className="text-sm font-sans font-black text-slate-800 leading-none mt-1.5 block font-mono">
                    {BUSINESS.phoneLandlineDisplay}
                  </span>
                </div>
              </a>
            </div>

          </div>

          {/* RIGHT: Styled Iframe Map matching Calle de la Torrecilla del Leal 2, Madrid */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            {/* Embedded interactive map */}
            <div className="flex-1 bg-white border border-slate-200 p-2 rounded-2xl shadow-sm min-h-[280px] md:min-h-[380px] flex flex-col overflow-hidden group">
              <div className="flex items-center gap-2 p-3 border-b border-slate-100 bg-slate-50/80 rounded-t-xl select-none">
                <MapPin className="w-4 h-4 text-red-500" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide leading-none">
                    Dirección Física del Taller
                  </h4>
                  <span className="text-[9px] text-gray-500 font-mono mt-1 block">{BUSINESS.address.street} • Lavapiés</span>
                </div>
              </div>

              {/* Map Iframe */}
              <div className="flex-1 relative bg-slate-100 rounded-b-xl overflow-hidden min-h-[220px]">
                <iframe
                  title={`Ubicación de ${BUSINESS.name}`}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=-3.704230%2C40.408221%2C-3.698000%2C40.412400&layer=mapnik&marker=${BUSINESS.geo.lat}%2C${BUSINESS.geo.lng}`}
                  className="absolute inset-0 w-full h-full filter saturate-[0.85] contrast-[1.02]"
                />
                
                {/* Floating directions link */}
                <div className="absolute bottom-3 left-3 right-3 z-10 bg-[#14345a] text-white p-3 rounded-lg shadow-xl flex items-center justify-between border-b-[3px] border-[#c8b36a]">
                  <span className="text-[10px] text-gray-200 font-sans leading-tight">
                    Frente a la farmacia clásica, junto a la Plaza de Lavapiés.
                  </span>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Calle+de+la+Torrecilla+del+Leal,+2,+Centro,+28012+Madrid"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 px-3 bg-[#c8b36a] hover:bg-[#b28e46] text-slate-950 font-sans font-black text-[10px] uppercase rounded tracking-wider cursor-pointer whitespace-nowrap"
                  >
                    Cómo Llegar →
                  </a>
                </div>
              </div>
            </div>

            {/* Quick localized notes */}
            <div className="bg-[#14345a] border-[2px] border-[#c8b36a]/30 rounded-xl p-5 text-white/95 text-xs text-left leading-relaxed space-y-1.5 shadow-md">
              <span className="text-amber-300 font-bold uppercase block text-[10px] tracking-wider font-mono">
                📅 Cobertura de Desplazamiento Directo:
              </span>
              <p>
                Atendemos de forma preferente y rapidísima en <strong>Lavapiés, Tirso de Molina, Antón Martín, Embajadores, Ronda de Atocha, Puerta de Toledo, Barrio de las Letras, Sol</strong> y alrededores de Madrid Distrito Centro.
              </p>
              <p className="text-gray-300 font-mono text-[10px]">
                *Consulte tarifas para desplazamientos fuera de la M-30.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
