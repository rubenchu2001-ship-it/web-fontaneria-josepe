/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Cookie, X, ShieldAlert } from "lucide-react";

interface CookiesBannerProps {
  onOpenCookiesPolicy: () => void;
  onConsentChange?: (consent: { technical: boolean; analytics: boolean; preferences: boolean }) => void;
}

export default function CookiesBanner({
  onOpenCookiesPolicy,
  onConsentChange,
}: CookiesBannerProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user already gave consent
    const storedChoice = localStorage.getItem("josepe_cookies_v1");
    if (!storedChoice) {
      // Small delay for clean entrance transition
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const consent = { technical: true, analytics: true, preferences: true };
    localStorage.setItem("josepe_cookies_v1", JSON.stringify(consent));
    if (onConsentChange) onConsentChange(consent);
    setIsVisible(false);
  };

  const handleRejectAll = () => {
    const consent = { technical: true, analytics: false, preferences: false };
    localStorage.setItem("josepe_cookies_v1", JSON.stringify(consent));
    if (onConsentChange) onConsentChange(consent);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div 
      id="cookie-consent-banner"
      className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-slate-900/95 backdrop-blur-md border-t border-[#c5a059]/40 shadow-2xl animate-in slide-in-from-bottom duration-300"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 py-2 px-2 sm:px-4">
        
        {/* Info Text */}
        <div className="flex items-start md:items-center gap-3 text-left max-w-3xl">
          <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg shrink-0 mt-1 md:mt-0">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <p className="text-gray-200 text-xs sm:text-sm font-sans leading-relaxed">
              Utilizamos cookies para mejorar tu experiencia de navegación y analizar el uso de nuestra página de <strong>Fontanería Josepe</strong> de acuerdo con la normativa española LSSI-CE y RGPD. Puedes aceptar todas, rechazarlas o configurar tus opciones.
            </p>
            <button
              onClick={onOpenCookiesPolicy}
              className="text-amber-400 hover:text-amber-300 text-[11px] sm:text-xs font-semibold underline underline-offset-4 cursor-pointer focus:outline-none"
            >
              Leer más información en la Política de Cookies
            </button>
          </div>
        </div>

        {/* Real Action Buttons conforme a la AEPD en España */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 w-full md:w-auto shrink-0">
          <button
            onClick={onOpenCookiesPolicy}
            type="button"
            className="w-full sm:w-auto px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs uppercase tracking-wide rounded-xl border border-slate-700/60 transition-all cursor-pointer focus:outline-none"
          >
            Configurar
          </button>
          <button
            onClick={handleRejectAll}
            type="button"
            className="w-full sm:w-auto px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase tracking-wide rounded-xl border border-slate-700/60 transition-all cursor-pointer focus:outline-none"
          >
            Rechazar
          </button>
          <button
            onClick={handleAcceptAll}
            type="button"
            className="w-full sm:w-auto px-5 py-2.5 bg-[#c5a059] hover:bg-[#b08b47] text-slate-950 font-sans font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer focus:outline-none"
          >
            Aceptar todas
          </button>
        </div>

      </div>
    </div>
  );
}
