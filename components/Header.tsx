"use client";
import { useState, useEffect } from "react";
import { useLocale } from "@/lib/i18n";

export default function Header() {
  const { locale, setLocale, t } = useLocale();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-primary text-bg-light border-white/10 py-3"
          : "bg-transparent text-text-main border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Pure Typographic Wordmark - BANNED icon glyph completely removed */}
        <a href="#" className="flex flex-col group focus:outline-none">
          <span className="font-display font-bold text-xl md:text-2xl tracking-widest uppercase transition-colors group-hover:text-accent">
            ЖИВИЙ ХЛІБ
          </span>
          <span className="text-[8px] tracking-[0.45em] uppercase opacity-75 font-mono">
            SOURDOUGH LAB
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest uppercase">
          <a href="#catalog" className="hover:text-accent transition-colors">{String(t("nav.catalog"))}</a>
          <a href="#process" className="hover:text-accent transition-colors">{String(t("nav.process"))}</a>
          <a href="#standards" className="hover:text-accent transition-colors">{String(t("nav.standards"))}</a>
          <a href="#faq" className="hover:text-accent transition-colors">{String(t("nav.faq"))}</a>
          <a href="#contact" className="hover:text-accent transition-colors">{String(t("nav.contact"))}</a>
        </nav>

        {/* Contact info & language toggler */}
        <div className="flex items-center gap-6">
          <a href="tel:+380322000200" className="hidden sm:inline-block font-mono text-xs tracking-wider border-b border-dotted border-current hover:text-accent transition-colors">
            +38 032 200 02 00
          </a>
          <div className="flex gap-1 text-[10px] font-mono border border-current/20 rounded-sm p-0.5">
            <button
              onClick={() => setLocale("uk")}
              className={`px-1.5 py-0.5 rounded-sm transition-all ${locale === "uk" ? "bg-accent text-white border-transparent" : "opacity-60 hover:opacity-100"}`}
            >
              UA
            </button>
            <button
              onClick={() => setLocale("en")}
              className={`px-1.5 py-0.5 rounded-sm transition-all ${locale === "en" ? "bg-accent text-white border-transparent" : "opacity-60 hover:opacity-100"}`}
            >
              EN
            </button>
          </div>
        </div>

      </div>
    </header>
  );
}
