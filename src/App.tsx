/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import History from "./components/History";
import WhyUs from "./components/WhyUs";
import BeforeAfter from "./components/BeforeAfter";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BudgetModal from "./components/BudgetModal";
import CookiesBanner from "./components/CookiesBanner";
import LegalModals from "./components/LegalModals";

export default function App() {
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("reparacion");
  const [activePolicy, setActivePolicy] = useState<"cookies" | "privacidad" | "aviso" | null>(null);

  const handleOpenBudget = (serviceId: string = "reparacion") => {
    setSelectedService(serviceId);
    setIsBudgetOpen(true);
  };

  const handleCloseBudget = () => {
    setIsBudgetOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-800 font-sans selection:bg-[#c5a059]/30 selection:text-slate-900">
      
      {/* Scroll indicator bar at the absolute top */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-[#c5a059] z-50 pointer-events-none" />

      {/* Header element */}
      <Navbar onOpenBudgetModal={() => handleOpenBudget("reparacion")} />

      {/* Core structured sections */}
      <main className="overflow-x-hidden">
        
        {/* Hero with big typography & visual SVG logo */}
        <Hero onOpenBudgetModal={() => handleOpenBudget("reparacion")} />

        {/* Dynamic target services grid */}
        <Services onOpenBudgetModal={(srvId) => handleOpenBudget(srvId)} />

        {/* High-fidelity visual Story of the neighborhood */}
        <History />

        {/* Trust block value coordinates */}
        <WhyUs />

        {/* Interactive Before/After comparing slide & portfolios */}
        <BeforeAfter />

        {/* User ratings list & persistent feedback loader */}
        <Reviews />

        {/* Interactive map node and prefilled calls */}
        <Contact />

      </main>

      {/* Footer and dynamic policy modals */}
      <Footer onOpenPolicy={(policy) => setActivePolicy(policy)} />

      {/* Interactive quote request Multi-step flow */}
      <BudgetModal
        isOpen={isBudgetOpen}
        onClose={handleCloseBudget}
        preselectedService={selectedService}
      />

      {/* RGPD-compliant Cookie Consent Banner */}
      <CookiesBanner onOpenCookiesPolicy={() => setActivePolicy("cookies")} />

      {/* Centralized Legal Policies Modals (Cookies, Privacy, Legal Warning) */}
      <LegalModals
        isOpen={activePolicy !== null}
        type={activePolicy}
        onClose={() => setActivePolicy(null)}
        onSaveCookies={(consent) => {
          localStorage.setItem("josepe_cookies_v1", JSON.stringify(consent));
        }}
      />

    </div>
  );
}

