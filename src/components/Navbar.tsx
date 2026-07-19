/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, Phone, CalendarRange } from "lucide-react";
import { BUSINESS } from "../data/business";
import logoImg from "../assets/images/logo-mark.png";

interface NavbarProps {
  onOpenBudgetModal: () => void;
}

const MENU_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre nosotros", href: "#sobre-nosotros" },
  { label: "Trabajos", href: "#trabajos-realizados" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar({ onOpenBudgetModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#inicio");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = MENU_LINKS.map((link) => document.querySelector(link.href)).filter(
      (el): el is Element => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const topOffset = 80; // height of the fixed navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#14345a]/95 backdrop-blur-md shadow-lg border-b border-[#c8b36a]/30 py-1.5 md:py-2"
          : "bg-[#14345a] py-3 md:py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Name Area - Logo + Elegant text typography */}
          <a
            href="#inicio"
            onClick={(e) => handleLinkClick(e, "#inicio")}
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
            id="nav-logo-link"
          >
            <img
              src={logoImg}
              alt={`${BUSINESS.name} - Logo`}
              width={64}
              height={64}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full shrink-0"
            />
            <div className="flex flex-col text-left justify-center select-none">
              <span className="font-serif italic text-white text-xs md:text-sm font-normal tracking-wide leading-none">
                Fontanería
              </span>
              <span className="font-sans font-black text-[#c8b36a] text-lg md:text-2xl uppercase tracking-wider leading-none mt-1 shadow-sm">
                Josepe
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-7">
            <div className="flex items-center gap-6">
              {MENU_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={activeSection === link.href ? "true" : undefined}
                  className={`font-sans font-medium transition-colors text-sm py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#c8b36a] after:transition-all after:duration-300 ${
                    activeSection === link.href
                      ? "text-[#c8b36a] after:w-full"
                      : "text-slate-200 hover:text-[#c8b36a] after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <a
                href={`tel:${BUSINESS.phoneMobile}`}
                className="flex items-center gap-1.5 text-xs text-amber-300 hover:text-white transition-colors py-2 px-3 bg-white/5 hover:bg-white/10 rounded-lg border border-[#c8b36a]/20 font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-[#c8b36a]" />
                <span>{BUSINESS.phoneMobileDisplay}</span>
              </a>
              
              <button
                type="button"
                onClick={onOpenBudgetModal}
                className="bg-[#c8b36a] hover:bg-[#b08b47] text-slate-950 font-sans font-black text-xs py-2.5 px-4 rounded-xl shadow-md border-b-[3px] border-[#9c843f] transition-all cursor-pointer"
                id="navbar-budget-btn"
              >
                Solicitar presupuesto
              </button>
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href={`tel:${BUSINESS.phoneMobile}`}
              className="flex items-center justify-center p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/25"
              aria-label="Llamar por teléfono"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu-panel"
              id="mobile-menu-burger"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div id="mobile-menu-panel" className="lg:hidden bg-[#14345a] border-t border-white/10 shadow-inner px-4 pt-3 pb-6 space-y-4">
          <div className="flex flex-col gap-1">
            {MENU_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="block font-sans font-semibold text-slate-100 hover:text-[#c8b36a] hover:bg-white/5 px-3 py-2.5 rounded-lg text-sm transition-all border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3 border-t border-white/10">
            <div className="flex gap-2.5">
              <a
                href={`tel:${BUSINESS.phoneLandline}`}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-800 text-white p-3 rounded-xl text-xs font-mono border border-slate-700"
              >
                <span>☎ {BUSINESS.phoneLandlineDisplay}</span>
              </a>
              <a
                href={`tel:${BUSINESS.phoneMobile}`}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-800 text-white p-3 rounded-xl text-xs font-mono border border-slate-700"
              >
                <span>📱 {BUSINESS.phoneMobileDisplay}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenBudgetModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#c8b36a] hover:bg-[#b08b47] text-slate-950 font-black p-3.5 rounded-xl shadow-lg transition-all text-xs uppercase tracking-wider cursor-pointer"
              id="mobile-budget-btn"
            >
              <CalendarRange className="w-4 h-4 text-slate-950" />
              <span>Solicitar presupuesto</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
