
"use client";
import { useState, FormEvent } from "react";
import { useLocale } from "@/lib/i18n";

export default function ContactForm() {
  const { t } = useLocale();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <section id="contact" className="bg-primary text-white py-24 relative overflow-hidden z-10">
      
      {/* Decorative background radial blobs (No tech network style) */}
      <div 
        className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-accent/5 pointer-events-none select-none blur-[120px] z-0" 
        aria-hidden="true"
      />
      <div 
        className="absolute -bottom-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 pointer-events-none select-none blur-[100px] z-0" 
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Context Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <span className="text-accent text-[11px] font-mono tracking-[0.25em] uppercase block mb-3">
              {String(t("form.kicker"))}
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {String(t("form.title"))}
            </h2>
            <p className="text-bg-light/60 text-xs sm:text-sm font-body leading-relaxed max-w-sm mb-8">
              {String(t("form.desc"))}
            </p>

            {/* Structured contact specs */}
            <div className="flex flex-col gap-3 text-[10px] font-mono text-bg-light/50 border-t border-white/10 pt-6 max-w-sm">
              <div>ЛОКАЦІЯ: ЛЬВІВ, ПЛ. РИНОК 12 / ВУЛ. ШЕВЧЕНКА</div>
              <div>ГРАФІК: ЩОДНЯ З 08:00 ДО 20:00</div>
              <div>КОНТАКТНИЙ EMAIL: LAB@ZHYVYIKHLIB.LVIV.UA</div>
              <div>ТЕЛЕФОН: <a href="tel:+380322000200" className="text-accent hover:underline">+38 032 200 02 00</a></div>
            </div>

            {/* Hours mini table */}
            <div className="mt-8 max-w-sm border border-white/10 p-4 rounded-sm bg-white/[0.02]">
              <span className="text-[9px] font-mono tracking-widest text-accent uppercase block mb-3">ВИРОБНИЧИЙ ЦИКЛ ПОСТАВОК</span>
              <div className="flex justify-between text-[10px] font-mono py-1 border-b border-white/5 text-bg-light/80">
                <span>ПШЕНИЧНІ СОРТИ (щодня):</span>
                <span>З 08:00 РАНКУ</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono py-1 border-b border-white/5 text-bg-light/80">
                <span>ЖИТНІ СОРТИ (вт, чт, сб):</span>
                <span>З 09:30 РАНКУ</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono py-1 text-bg-light/80">
                <span>СПЕЛЬТА ТА БРІОШ (ср, нд):</span>
                <span>З 10:00 РАНКУ</span>
              </div>
            </div>

          </div>

          {/* Sourdough reservation form card on solid ground */}
          <div className="lg:col-span-7 w-full">
            <form
              onSubmit={handleSubmit}
              className="bg-primary/95 border border-white/10 p-8 sm:p-10 shadow-2xl rounded-sm flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full name input */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-mono tracking-wider text-bg-light/50 uppercase mb-2">
                    {String(t("form.name"))} *
                  </label>
                  <input
                    type="text"
                    required
                    className="bg-white/5 border border-white/10 p-3.5 text-xs font-mono text-white rounded-sm focus:border-accent focus:outline-none"
                    placeholder="Михайло"
                  />
                </div>

                {/* Telephone input */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-mono tracking-wider text-bg-light/50 uppercase mb-2">
                    {String(t("form.phone"))} *
                  </label>
                  <input
                    type="tel"
                    required
                    className="bg-white/5 border border-white/10 p-3.5 text-xs font-mono text-white rounded-sm focus:border-accent focus:outline-none"
                    placeholder="+380 97 000 00 00"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Sourdough select category */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-mono tracking-wider text-bg-light/50 uppercase mb-2">
                    {String(t("form.bread_type"))}
                  </label>
                  <select className="bg-primary border border-white/10 p-3.5 text-xs font-mono text-white rounded-sm focus:border-accent focus:outline-none">
                    <option>Пшеничний Тартин</option>
                    <option>Житній Делікатний</option>
                    <option>Бородинський Спецпомол</option>
                    <option>Стародавня Спельта</option>
                    <option>Львівський Насіннєвий</option>
                  </select>
                </div>

                {/* Batch weight input */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-mono tracking-wider text-bg-light/50 uppercase mb-2">
                    {String(t("form.weight"))} *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    defaultValue="2"
                    required
                    className="bg-white/5 border border-white/10 p-3.5 text-xs font-mono text-white rounded-sm focus:border-accent focus:outline-none"
                  />
                </div>

              </div>

              {/* Booking requested date */}
              <div className="flex flex-col">
                <label className="text-[10px] font-mono tracking-wider text-bg-light/50 uppercase mb-2">
                  {String(t("form.date"))} *
                </label>
                <input
                  type="date"
                  required
                  className="bg-white/5 border border-white/10 p-3.5 text-xs font-mono text-white rounded-sm focus:border-accent focus:outline-none"
                />
              </div>

              {/* Submission CTA and interactive status panels */}
              <div className="pt-4 flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-4 bg-accent hover:bg-accent-hover text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded-sm disabled:opacity-50"
                >
                  {status === "loading" ? String(t("form.loading")) : String(t("form.submit"))}
                </button>

                {status === "success" && (
                  <div className="p-4 bg-emerald-950/80 text-emerald-300 text-xs font-mono border border-emerald-500/20 rounded-sm">
                    {String(t("form.success"))}
                  </div>
                )}
                
                {/* Trust microline statement */}
                <span className="text-[9px] font-mono text-bg-light/40 text-center uppercase tracking-wider block mt-2">
                  ГАРАНТУЄМО 100% ПОВЕРНЕННЯ КОШТІВ, ЯКЩО ПОРУШЕНО ТЕХНОЛОГІЧНИЙ РЕЖИМ ВИПІКАННЯ.
                </span>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
