/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Shield, Cookie, FileText, Check, X, Info, Settings, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "../data/business";

interface LegalModalsProps {
  isOpen: boolean;
  type: "cookies" | "privacidad" | "aviso" | null;
  onClose: () => void;
  onSaveCookies?: (consent: { technical: boolean; analytics: boolean; preferences: boolean }) => void;
}

export default function LegalModals({
  isOpen,
  type,
  onClose,
  onSaveCookies,
}: LegalModalsProps) {
  // Local state for the cookie configuration toggles
  const [cookieSettings, setCookieSettings] = useState({
    technical: true, // Always true (essential)
    analytics: true,
    preferences: true,
  });

  // Load existing cookie preferences on mount/open
  useEffect(() => {
    if (isOpen && type === "cookies") {
      const stored = localStorage.getItem("josepe_cookies_v1");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setCookieSettings({
            technical: true,
            analytics: parsed.analytics !== false,
            preferences: parsed.preferences !== false,
          });
        } catch (e) {
          // Fallback to default
        }
      }
    }
  }, [isOpen, type]);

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

  if (!isOpen || !type) return null;

  const handleSavePreferences = () => {
    if (onSaveCookies) {
      onSaveCookies(cookieSettings);
    }
    onClose();
  };

  const handleAcceptAll = () => {
    const allOn = { technical: true, analytics: true, preferences: true };
    if (onSaveCookies) {
      onSaveCookies(allOn);
    }
    onClose();
  };

  const handleRejectAll = () => {
    const essentialOnly = { technical: true, analytics: false, preferences: false };
    if (onSaveCookies) {
      onSaveCookies(essentialOnly);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      {/* Dark backdrop blur */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        id="legal-modal-content"
        className="relative bg-white text-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-[#c8b36a] z-10 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header decoration */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0f1d35] via-[#c8b36a] to-[#0f1d35]" />

        {/* Modal Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            {type === "cookies" && (
              <div className="p-2 bg-amber-500/10 text-amber-600 rounded-lg">
                <Cookie className="w-5 h-5" />
              </div>
            )}
            {type === "privacidad" && (
              <div className="p-2 bg-indigo-500/10 text-indigo-600 rounded-lg">
                <Shield className="w-5 h-5" />
              </div>
            )}
            {type === "aviso" && (
              <div className="p-2 bg-emerald-500/10 text-emerald-600 rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
            )}

            <h3 id="legal-modal-title" className="font-sans font-black text-[#0f1d35] text-lg sm:text-xl uppercase tracking-wide">
              {type === "cookies" && "Política de Cookies"}
              {type === "privacidad" && "Política de Privacidad"}
              {type === "aviso" && "Aviso Legal"}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900 cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 text-sm text-slate-600 font-sans leading-relaxed text-left">
          
          {/* ==================== POLÍTICA DE COOKIES ==================== */}
          {type === "cookies" && (
            <>
              <div className="space-y-4">
                <div className="p-4 bg-amber-500/5 border-l-4 border-[#c8b36a] rounded-r-xl">
                  <p className="text-slate-700 font-medium text-xs sm:text-sm">
                    Estás consultando la <strong className="text-amber-700">Política de Cookies</strong> oficial y actualizada de <strong>Fontanería Josepe</strong>, adecuada a la normativa española del Reglamento General de Protección de Datos (RGPD) y la LSSI-CE.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] flex items-center gap-1.5 uppercase tracking-wide">
                    <Info className="w-4 h-4 text-amber-500" />
                    1. ¿Qué son las cookies?
                  </h4>
                  <p>
                    Las cookies son pequeños archivos de texto que se almacenan en el navegador de tu ordenador, móvil o tableta al visitar nuestra página web. Sirven para recordar tus preferencias de navegación, mejorar tu experiencia técnica de usuario y analizar de forma totalmente anónima cómo interactúas con el sitio web.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] flex items-center gap-1.5 uppercase tracking-wide">
                    <Settings className="w-4 h-4 text-[#c8b36a]" />
                    2. Uso de cookies en nuestra web
                  </h4>
                  <p>
                    En <strong>Fontanería Josepe</strong> utilizamos cookies propias y de terceros con el fin de:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    <li>Garantizar y mejorar el correcto funcionamiento de la página de forma técnica y segura.</li>
                    <li>Recordar tus preferencias configuradas por el visitante (como el idioma o avisos ya cerrados).</li>
                    <li>Analizar visitas y comportamiento de navegación para optimizar constantemente el rendimiento y diseño.</li>
                    <li>Ofrecer un mejor y más eficiente servicio de asistencia de fontanería online.</li>
                  </ul>
                </div>

                {/* 3. TIPOS DE COOKIES - CARDS */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">
                    3. Tipos de cookies utilizadas
                  </h4>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {/* Cookies Técnicas */}
                    <div className="p-4 border border-blue-100 rounded-xl bg-slate-50 flex items-start gap-3">
                      <div className="p-2 bg-blue-100 text-blue-700 rounded-lg mt-0.5">
                        <Check className="w-4 h-4 stroke-[3px]" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800 text-xs uppercase tracking-wide">Cookies Técnicas</span>
                          <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.5 rounded uppercase">Obligatorias</span>
                        </div>
                        <p className="text-xs text-slate-600">
                          Necesarias e indispensables para el correcto funcionamiento de la web. Permiten navegar con total fluidez, utilizar las funciones básicas de seguridad y garantizar que la página cargue correctamente sin fallos. No recopilan información de marketing ni se pueden desactivar.
                        </p>
                      </div>
                    </div>

                    {/* Cookies de Análisis */}
                    <div className="p-4 border border-amber-100 rounded-xl bg-amber-500/5 flex items-start gap-3">
                      <div className="p-2 bg-amber-100 text-[#c5a059] rounded-lg mt-0.5 shrink-0">
                        <input
                          type="checkbox"
                          checked={cookieSettings.analytics}
                          onChange={(e) => setCookieSettings({ ...cookieSettings, analytics: e.target.checked })}
                          className="w-4 h-4 cursor-pointer accent-amber-600"
                          id="cookie-analytics-check"
                        />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <label htmlFor="cookie-analytics-check" className="font-bold text-slate-800 text-xs uppercase tracking-wide cursor-pointer">
                            Cookies de Análisis
                          </label>
                          <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-1.5 py-0.5 rounded uppercase">Opcional</span>
                        </div>
                        <p className="text-xs text-slate-600">
                          Nos ayudan a recopilar datos meramente estadísticos sobre las cookies y el tráfico de visitas de forma totalmente anónima. Nos permite conocer cómo los usuarios utilizan la página principal, su sección favorita y qué flujos necesitan ser optimizados para ofrecer un mejor servicio técnico.
                        </p>
                      </div>
                    </div>

                    {/* Cookies de Preferencias */}
                    <div className="p-4 border border-indigo-100 rounded-xl bg-indigo-50/5 flex items-start gap-3">
                      <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg mt-0.5 shrink-0">
                        <input
                          type="checkbox"
                          checked={cookieSettings.preferences}
                          onChange={(e) => setCookieSettings({ ...cookieSettings, preferences: e.target.checked })}
                          className="w-4 h-4 cursor-pointer accent-indigo-600"
                          id="cookie-pref-check"
                        />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <label htmlFor="cookie-pref-check" className="font-bold text-slate-800 text-xs uppercase tracking-wide cursor-pointer">
                            Cookies de Preferencias
                          </label>
                          <span className="text-[10px] bg-indigo-100 text-indigo-700 font-bold px-1.5 py-0.5 rounded uppercase">Opcional</span>
                        </div>
                        <p className="text-xs text-slate-600">
                          Permiten que la página web recuerde información o configuraciones seleccionadas por el visitante, tales como el estado de haber visto trabajos previos de fontanería, las preferencias del presupuesto o datos básicos introducidos para facilitar que no tengas que rellenarlos de nuevo.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. GESTIÓN DE COOKIES */}
                <div className="space-y-3 pt-1">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">
                    4. Gestión de Cookies y Personalización
                  </h4>
                  <p>
                    Puedes aceptar, configurar o rechazar la instalación de cookies no esenciales de forma directa marcando o desmarcando los selectores anteriores y guardando tu elección. Además, puedes configurar tu navegador web (Google Chrome, Firefox, Safari, Microsoft Edge, etc.) para que bloquee o elimine las cookies guardadas de forma automática.
                  </p>
                  
                  {/* Inline interactive controller */}
                  <div className="flex flex-wrap gap-2.5 p-3 rounded-xl bg-[#0f1d35]/5 border border-slate-200 mt-2">
                    <button
                      onClick={handleAcceptAll}
                      type="button"
                      className="bg-[#0f1d35] hover:bg-[#c8b36a] text-white font-bold px-4 py-2 rounded-lg text-xs uppercase transition-colors"
                    >
                      Aceptar todas las cookies
                    </button>
                    <button
                      onClick={handleSavePreferences}
                      type="button"
                      className="bg-[#c8b36a] hover:bg-[#b08b47] text-white font-bold px-4 py-2 rounded-lg text-xs uppercase transition-colors"
                    >
                      Configurar preferencias
                    </button>
                    <button
                      onClick={handleRejectAll}
                      type="button"
                      className="border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold px-4 py-2 rounded-lg text-xs uppercase transition-colors"
                    >
                      Rechazar opcionales
                    </button>
                  </div>
                </div>

                {/* 5. RESPONSABLE */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">
                    5. Información del Responsable del Sitio
                  </h4>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <p className="font-bold text-slate-800 text-xs">Empresa de Servicios:</p>
                      <p className="text-xs">{BUSINESS.name}</p>
                      <p className="text-xs">Titular actual: {BUSINESS.owner}</p>
                    </div>
                    <div className="space-y-1.5 text-xs text-slate-600">
                      <p className="flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{BUSINESS.address.street} LOCAL<br />Centro, {BUSINESS.address.postalCode} {BUSINESS.address.city}</span>
                      </p>
                      <p className="flex items-center gap-1.5 mt-1 font-mono">
                        <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Móvil: {BUSINESS.phoneMobileDisplay}</span>
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </>
          )}

          {/* ==================== POLÍTICA DE PRIVACIDAD ==================== */}
          {type === "privacidad" && (
            <>
              <div className="space-y-4">
                <p>
                  En cumplimiento con el <strong>Reglamento General de Protección de Datos (RGPD)</strong> y la Ley Orgánica por la que se adaptan las normas de la protección de datos en España, te ofrecemos un desglose detallado de cómo tratamos tus datos personales.
                </p>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">1. Responsable del Tratamiento</h4>
                  <p>
                    El responsable de la recogida de datos y tramitación correspondiente a través del sitio web es <strong>{BUSINESS.name}</strong>, con dirección fiscal y física en <strong>{BUSINESS.address.street} LOCAL, Centro, {BUSINESS.address.postalCode} {BUSINESS.address.city}</strong>, gestionada por su dirección a cargo de {BUSINESS.owner}.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">2. Finalidad de la Recogida</h4>
                  <p>
                    Recogemos únicamente los datos mínimos indispensables para:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Dar respuesta a sus solicitudes de consulta técnica o aviso de avería de fontanería.</li>
                    <li>Confeccionar y remitir un presupuesto de materiales y mano de obra a medida.</li>
                    <li>Establecer contacto telefónico para concretar citas y visitas de diagnóstico.</li>
                  </ul>
                  <p>
                    Bajo ningún concepto utilizaremos sus datos personales para mandarle anuncios publicitarios externos de spam sin consentimiento expreso.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">3. Legitimación del Tratamiento</h4>
                  <p>
                    La base legal del tratamiento reside en el <strong>consentimiento expreso</strong> del usuario que remite su información a través de los formularios o por llamadas de contacto directo, indispensable para la formalización del servicio preventivo de fontanería.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">4. Tus Derechos Legales</h4>
                  <p>
                    Como titular de los datos, tiene derecho a ejercer gratuitamente el <strong>Acceso, Rectificación, Supresión (Olvido), Limitación y Oposición</strong> de sus datos. Puede ejercer estos derechos enviando su solicitud o comunicándose telefónicamente al número de atención al cliente de lunes a viernes.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* ==================== AVISO LEGAL ==================== */}
          {type === "aviso" && (
            <>
              <div className="space-y-4">
                <p>
                  En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), te facilitamos la información regulada de este sitio web.
                </p>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">1. Datos Identificativos</h4>
                  <ul className="space-y-1 list-none pl-0">
                    <li><strong>Nombre Comercial:</strong> {BUSINESS.name}</li>
                    <li><strong>Dirección del Negocio:</strong> {BUSINESS.owner}</li>
                    <li><strong>Domicilio Social:</strong> {BUSINESS.address.street} LOCAL, Centro, {BUSINESS.address.postalCode} {BUSINESS.address.city}</li>
                    <li><strong>Teléfono de Contacto:</strong> {BUSINESS.phoneMobileDisplay} / {BUSINESS.phoneLandlineDisplay}</li>
                    <li><strong>Ámbito Profesional:</strong> Servicios y reparaciones técnicas de fontanería, desatascos y reformas de baño en la Comunidad de Madrid.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">2. Propiedad Intelectual</h4>
                  <p>
                    Toda la maquetación, los logotipos emblemáticos (incluidos los elementos tridimensionales), textos descriptivos, imágenes comparativas reales y metodologías artesanales de este sitio web son propiedad exclusiva de <strong>Fontanería Josepe</strong> o poseen licencias correspondientes. Queda prohibida la reproducción parcial o total no autorizada.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0f1d35] uppercase tracking-wide">3. Limitación de Responsabilidad</h4>
                  <p>
                    Las descripciones técnicas de fontanería expuestas tienen carácter meramente informativo. Para resolver cualquier avería o dictamen de forma segura, es indispensable la intervención y diagnóstico in situ de uno de nuestros fontaneros autorizados calificados.
                  </p>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 px-6 py-4 flex flex-col sm:flex-row sm:justify-end gap-2.5 z-10">
          {type === "cookies" ? (
            <>
              <button
                onClick={handleRejectAll}
                className="w-full sm:w-auto px-4 py-2 border border-slate-300 hover:bg-slate-100 font-bold rounded-xl text-xs uppercase text-slate-700 font-sans tracking-wide transition-all cursor-pointer"
              >
                Rechazar opcionales
              </button>
              <button
                onClick={handleSavePreferences}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#c8b36a] hover:bg-[#b08b47] font-bold text-white rounded-xl text-xs uppercase font-sans tracking-wide transition-all cursor-pointer"
              >
                Guardar preferencias
              </button>
              <button
                onClick={handleAcceptAll}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#0f1d35] hover:bg-slate-900 font-bold text-white rounded-xl text-xs uppercase font-sans tracking-wide transition-all cursor-pointer"
              >
                Aceptar todas
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#0f1d35] hover:bg-slate-900 font-bold text-white rounded-xl text-xs uppercase font-sans tracking-wide transition-all cursor-pointer"
            >
              Cerrar
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
