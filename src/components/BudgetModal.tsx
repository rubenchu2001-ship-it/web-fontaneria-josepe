/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { X, Calendar, ArrowRight, ArrowLeft, ShieldCheck, CheckCircle2, PhoneCall, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BUSINESS, buildWhatsAppUrl } from "../data/business";
import { MADRID_BARRIOS } from "../data/locations";
import { sendLeadEmail } from "../lib/emailjs";

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

const MADRID_ZONAS = MADRID_BARRIOS;

const SERVICES_CONFIG = [
  {
    id: "reparacion",
    name: "Reparación de Fontanería",
    icon: "🔧",
    subtext: "Fugas de agua, averías de tuberías, atascos, desagües",
    baseColor: "#ef4444",
    priceRange: "60€ - 150€"
  },
  {
    id: "cocina_bano",
    name: "Instalaciones en Baños y Cocinas",
    icon: "🚿",
    subtext: "Cambiar grifería, instalación de sanitarios, platos de ducha, lavabos",
    baseColor: "#3b82f6",
    priceRange: "80€ - 300€"
  },
  {
    id: "termos",
    name: "Termos Eléctricos",
    icon: "🔥",
    subtext: "Instalación, sustitución rápida, termos de 50L, 80L, 100L",
    baseColor: "#f97316",
    priceRange: "180€ - 450€"
  },
  {
    id: "mantenimiento",
    name: "Mantenimiento General",
    icon: "🏠",
    subtext: "Revisores para particulares, comunidades o locales comerciales",
    baseColor: "#10b981",
    priceRange: "Desde 90€"
  }
];

export default function BudgetModal({ isOpen, onClose, preselectedService }: BudgetModalProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(
    preselectedService || SERVICES_CONFIG[0].id
  );
  const [urgency, setUrgency] = useState<"normal" | "urgente">("normal");
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zona, setZona] = useState(MADRID_ZONAS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentServiceObj = SERVICES_CONFIG.find((s) => s.id === selectedService) || SERVICES_CONFIG[0];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const buildWhatsappUrl = () => {
    const urgencyLabel = urgency === "urgente" ? "🚨 URGENTE (24 Horas)" : "📅 Servicio de cita previa";
    const message = `¡Hola! Me gustaría solicitar un presupuesto de Fontanería.

📍 *Datos del cliente:*
- Nombre: ${name}
- Teléfono: ${phone}
- Ubicación: ${zona}, Madrid Centro

🛠️ *Servicio solicitado:*
- Categoría: ${currentServiceObj.name}
- Tipo de urgencia: ${urgencyLabel}

📝 *Detalles de la avería/instalación:*
"${description || "Sin descripción adicional"}"

_Solicitado desde la página web de ${BUSINESS.name}_`;

    return buildWhatsAppUrl(message);
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Por favor, introduce tu nombre y teléfono de contacto.");
      return;
    }

    setSubmitError("");
    setIsSubmitting(true);
    try {
      await sendLeadEmail({
        from_name: name,
        from_phone: phone,
        service: currentServiceObj.name,
        urgency: urgency === "urgente" ? "Urgente (24h)" : "Cita previa",
        zone: zona,
        message: description || "Sin descripción adicional",
        source: "Modal de presupuesto",
      });
      setSubmitted(true);
    } catch (err) {
      console.error("No se pudo enviar el email de presupuesto", err);
      setSubmitError(
        "No hemos podido enviar tu solicitud por la web. Usa el botón de WhatsApp para no perder tu turno."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedService(SERVICES_CONFIG[0].id);
    setUrgency("normal");
    setDescription("");
    setName("");
    setPhone("");
    setZona(MADRID_ZONAS[0]);
    setSubmitted(false);
    setSubmitError("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="budget-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        id="modal-backdrop"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#c8b36a]/20 z-10">

        {/* Navy Header with Gold details */}
        <div className="bg-[#14345a] text-white p-5 flex justify-between items-center border-b-[3px] border-[#c8b36a]">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔧</span>
            <div>
              <h3 id="budget-modal-title" className="font-sans font-bold text-lg md:text-xl text-white tracking-wide">
                Presupuesto Transparente
              </h3>
              <p className="text-xs text-amber-300">
                Respuesta rápida • {BUSINESS.name} Madrid
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="p-1 px-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded transition-all cursor-pointer"
            onClick={onClose}
            aria-label="Cerrar modal"
            id="close-modal-btn"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Top Progress bar */}
        {!submitted && (
          <div className="bg-gray-100 h-1.5 w-full flex">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`h-full transition-all duration-300 ${
                  i <= step ? "bg-[#c8b36a]" : "bg-gray-200"
                }`}
                style={{ width: "25%" }}
              />
            ))}
          </div>
        )}

        {/* Content Section */}
        <div className="p-6 max-h-[75vh] overflow-y-auto bg-slate-50/50">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.18 }}
              >
                {/* STEP 1: SERVICE TYPE */}
                {step === 1 && (
                  <div>
                    <h4 className="text-[#14345a] font-sans font-bold text-lg mb-2 flex items-center gap-2">
                      <span className="text-[#c8b36a] font-extrabold text-xl">1.</span> ¿Qué servicio necesitas realizar?
                    </h4>
                    <p className="text-gray-600 text-sm mb-5">
                      Selecciona la categoría que mejor se adapte a tu necesidad para tu solicitud de presupuesto personalizado.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {SERVICES_CONFIG.map((srv) => (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => setSelectedService(srv.id)}
                          className={`flex items-start gap-4 p-4 rounded-xl text-left transition-all border cursor-pointer ${
                            selectedService === srv.id
                              ? "bg-slate-50 border-[#c8b36a] shadow-md ring-2 ring-[#c8b36a]/30"
                              : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm"
                          }`}
                        >
                          <span className="text-3xl bg-slate-100 p-2.5 rounded-xl">{srv.icon}</span>
                          <div>
                            <h5 className="font-bold text-[#14345a] text-base leading-snug">
                              {srv.name}
                            </h5>
                            <p className="text-gray-500 text-xs mt-1 leading-normal">
                              {srv.subtext}
                            </p>
                            <span className="inline-block mt-2 text-[11px] font-sans font-medium text-[#c8b36a] bg-amber-500/5 px-2 py-0.5 rounded border border-[#c8b36a]/30">
                              Presupuesto sin compromiso
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: DETAIL AND URGENCY */}
                {step === 2 && (
                  <div>
                    <h4 className="text-[#14345a] font-sans font-bold text-lg mb-2 flex items-center gap-2">
                      <span className="text-[#c8b36a] font-extrabold text-xl">2.</span> Danos más detalles sobre el trabajo
                    </h4>
                    <p className="text-gray-600 text-sm mb-4">
                      Cuéntanos brevemente qué ocurre para ajustar las herramientas y materiales necesarios.
                    </p>

                    {/* Urgency selection */}
                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Grado de urgencia del servicio:
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => setUrgency("normal")}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            urgency === "normal"
                              ? "bg-green-50 border-green-500 font-bold text-green-800 ring-2 ring-green-100"
                              : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
                          }`}
                        >
                          <div className="text-lg">📅 Cita Previa</div>
                          <div className="text-[11px] font-normal text-gray-500 mt-1">Coordinado de mutuo acuerdo, sin recargos</div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setUrgency("urgente")}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            urgency === "urgente"
                              ? "bg-red-50 border-red-500 font-bold text-red-800 ring-2 ring-red-100"
                              : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
                          }`}
                        >
                          <div className="text-lg">🚨 24h Urgencias</div>
                          <div className="text-[11px] font-normal text-gray-500 mt-1">Intervención rápida bajo llamada, siempre dando presupuesto y conveniencia</div>
                        </button>
                      </div>
                    </div>

                    {/* Description Textarea */}
                    <div className="mb-2">
                      <label htmlFor="problem-desc" className="block text-sm font-semibold text-gray-700 mb-2">
                        Describe el problema o instalación (opcional):
                      </label>
                      <textarea
                        id="problem-desc"
                        rows={3}
                        className="w-full p-3 border border-gray-300 rounded-xl bg-white font-sans text-sm focus:ring-2 focus:ring-[#c8b36a] focus:outline-none placeholder-gray-400"
                        placeholder="Ejemplo: Gotea el grifo debajo del fregadero de la cocina o necesito sustituir una cisterna de baño que pierde agua..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {/* STEP 3: CONTACT FORM */}
                {step === 3 && (
                  <div>
                    <h4 className="text-[#14345a] font-sans font-bold text-lg mb-2 flex items-center gap-2">
                      <span className="text-[#c8b36a] font-extrabold text-xl">3.</span> ¿Dónde debemos acudir?
                    </h4>
                    <p className="text-gray-600 text-sm mb-5">
                      {BUSINESS.name} atiende prioritariamente en Madrid Centro para asegurar la máxima rapidez. Elige tu zona.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name fields */}
                      <div className="md:col-span-2">
                        <label htmlFor="budget-name" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                          Tu nombre completo *
                        </label>
                        <input
                          id="budget-name"
                          type="text"
                          required
                          className="w-full p-3 border border-gray-300 rounded-xl bg-white text-sm focus:ring-2 focus:ring-[#c8b36a] focus:outline-none"
                          placeholder="Introduce tu nombre"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>

                      {/* Phone field */}
                      <div>
                        <label htmlFor="budget-phone" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                          Teléfono de contacto *
                        </label>
                        <input
                          id="budget-phone"
                          type="tel"
                          required
                          className="w-full p-3 border border-gray-300 rounded-xl bg-white text-sm focus:ring-2 focus:ring-[#c8b36a] focus:outline-none font-mono"
                          placeholder="Ej: 607 696 133"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>

                      {/* Neighborhood field */}
                      <div>
                        <label htmlFor="budget-zona" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                          Barrio / Zona de Madrid
                        </label>
                        <select
                          id="budget-zona"
                          className="w-full p-3 border border-gray-300 bg-white rounded-xl text-sm focus:ring-2 focus:ring-[#c8b36a] focus:outline-none"
                          value={zona}
                          onChange={(e) => setZona(e.target.value)}
                        >
                          {MADRID_ZONAS.map((z) => (
                             <option key={z} value={z}>
                               {z}
                             </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: BUDGET RANGE & WA ACTION */}
                {step === 4 && (
                  <div className="text-center">
                    <div className="inline-flex p-3 bg-amber-50 rounded-full text-[#c8b36a] mb-4">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h4 className="text-[#14345a] font-sans font-bold text-xl mb-1">
                      Tu Solicitud de Presupuesto
                    </h4>
                    <p className="text-gray-500 text-xs mb-5">
                      Comprometidos con un servicio transparente, honesto y sin sorpresas.
                    </p>

                    {/* Estimated card summary */}
                    <div className="bg-[#14345a] text-white p-5 rounded-2xl max-w-md mx-auto mb-6 text-left shadow-lg relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 transform translate-x-12 -translate-y-12 rotate-45 bg-[#c8b36a]/15 rounded-full w-44 h-44" />
                      
                      <span className="text-[10px] font-sans text-amber-300 uppercase tracking-wider bg-white/10 px-2.5 py-1 rounded-full font-bold">
                        {currentServiceObj.name}
                      </span>
                      
                      <div className="mt-4 flex flex-col gap-1">
                        <span className="text-gray-200 text-sm">Valoración y presupuesto:</span>
                        <span className="text-xl md:text-2xl font-sans font-black text-[#c8b36a]">
                          Totalmente Gratis y Sin Compromiso
                        </span>
                      </div>
                      
                      <div className="mt-3 text-xs text-white/85 space-y-1.5 border-t border-white/20 pt-3">
                        <p>📍 <strong>Lugar:</strong> {zona}, Centro Madrid</p>
                        <p>🛡️ <strong>Garantía:</strong> Desplazamiento gratuito y presupuesto in situ</p>
                        {urgency === "urgente" && (
                          <p className="text-red-300 font-semibold">🚨 Opción urgente: Recargo mínimo de llamada rápida de urgencia coordinado in situ.</p>
                        )}
                      </div>
                    </div>

                    <p className="text-gray-600 text-xs max-w-md mx-auto leading-relaxed mb-6">
                      *Los presupuestos definitivos se confirmarán previa inspección gratuita por parte de nuestros fontaneros oficiales. No cobramos sorpresas. Si aceptas, nos pondremos manos a la obra.
                    </p>

                    {/* Primary dispatch triggers */}
                    <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
                      <a
                        href={buildWhatsappUrl()}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold p-3 py-3.5 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wide cursor-pointer text-center"
                      >
                        <span>Completar por WhatsApp</span>
                        <span className="text-base">💬</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="flex-1 flex items-center justify-center gap-2 bg-[#14345a] hover:bg-[#1f4a7c] text-white font-bold p-3 py-3.5 rounded-xl transition-all text-sm border-2 border-[#14345a] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span>Enviando...</span>
                        ) : (
                          <>
                            <span>Enviar por la Web</span>
                            <ArrowRight className="w-4 h-4 text-amber-400" />
                          </>
                        )}
                      </button>
                    </div>

                    {submitError && (
                      <p role="alert" className="mt-4 text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-2.5 max-w-md mx-auto">
                        {submitError}
                      </p>
                    )}
                  </div>
                )}

                {/* MODAL NAVIGATION */}
                <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-between">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex items-center gap-1.5 text-gray-500 hover:text-[#14345a] text-sm font-semibold transition-all py-2 px-3 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Atrás</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex items-center gap-1.5 bg-[#c8b36a] hover:bg-[#b08b47] text-slate-950 py-2 px-5 rounded-lg text-sm font-bold shadow-md transition-all cursor-pointer"
                    >
                      <span>Siguiente</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : null}
                </div>
              </motion.div>
            ) : (
              /* COMPLETED STATE */
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="inline-flex text-[#25D366] mb-4">
                  <CheckCircle2 className="w-16 h-16" strokeWidth={1.5} />
                </div>
                <h4 className="text-[#14345a] font-sans font-black text-2xl mb-2">
                  ¡Petición Recibida Correctamente!
                </h4>
                <p className="text-gray-600 text-sm max-w-sm mx-auto mb-6">
                  Hemos tomado nota de tu solicitud de presupuesto, <strong>{name}</strong>. Un fontanero oficial de nuestro equipo te llamará en breve al <strong>{phone}</strong> para concretar la visita de forma gratuita.
                </p>

                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-amber-900 text-xs max-w-md mx-auto mb-8 text-left space-y-1.5">
                  <p className="font-bold flex items-center gap-1.5 text-amber-950 text-sm">
                    <span>💡</span> ¿Tienes prisa o es una avería grave de agua?
                  </p>
                  <p>
                    Puedes llamarnos directamente para atención telefónica inmediata al taller de Madrid Centro. Te atenderá Josepe o un técnico de guardia de forma directa.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-sm mx-auto">
                  <a
                    href={`tel:${BUSINESS.phoneMobile}`}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#14345a] hover:bg-[#1f4a7c] text-white font-bold p-3 rounded-lg transition-all text-xs uppercase"
                  >
                    <PhoneCall className="w-4 h-4 text-[#c8b36a]" />
                    <span>Llamada Móvil</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold p-3 rounded-lg transition-all text-xs"
                  >
                    Cerrar  Ventana
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
