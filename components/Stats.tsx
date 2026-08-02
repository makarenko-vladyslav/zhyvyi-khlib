
"use client";
import { useLocale } from "@/lib/i18n";

interface StatItem {
  value: string;
  label: string;
}

export default function Stats() {
  const { t } = useLocale();
  const items = t("stats.items") as StatItem[];

  return (
    <section className="bg-primary text-white border-b border-white/10 relative overflow-hidden py-24 z-10">
      
      {/* Background Watermark Layer */}
      <div 
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[14rem] leading-none text-white/[0.015] pointer-events-none select-none tracking-tighter whitespace-nowrap z-0"
        aria-hidden="true"
      >
        BIO-ACIDITY INDEX
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Kicker, Heading and Lede Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
          
          <div className="lg:col-span-6">
            <span className="text-accent text-[11px] font-mono tracking-[0.25em] uppercase block mb-3">
              {String(t("stats.kicker"))}
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-bg-light">
              {String(t("stats.title"))}
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <p className="text-accent font-display text-lg md:text-xl italic leading-relaxed">
              {String(t("stats.pull_quote"))}
            </p>
            <p className="text-bg-light/60 text-xs sm:text-sm font-body leading-relaxed">
              {String(t("stats.lead"))}
            </p>
          </div>

        </div>

        {/* Content Split: Stat Row left, 2-photo cluster right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Stat metrics cards */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-6">
            {items?.map((item, idx) => (
              <div 
                key={idx} 
                className="p-6 border border-white/5 bg-white/[0.02] rounded-sm flex flex-col justify-between"
              >
                <span className="font-display text-4xl md:text-5xl lg:text-6xl text-accent font-semibold tracking-tight tabular-nums mb-3">
                  {item.value}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-bg-light/50">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* 2-photo cluster (Asymmetric, rotated/overlapped) */}
          <div className="lg:col-span-5 relative h-[350px] flex items-center justify-center mt-12 lg:mt-0">
            {/* Photo 1: Base image */}
            <div className="absolute w-[60%] aspect-[3/4] left-0 top-0 overflow-hidden rounded-sm border border-white/10 shadow-2xl z-10">
              <img 
                src="https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=400" 
                alt="Sourdough preparation" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            
            {/* Photo 2: Overlapped and tilted photo */}
            <div className="absolute w-[55%] aspect-[3/4] right-4 bottom-0 overflow-hidden rounded-sm border border-accent/20 shadow-2xl z-20 rotate-3 bg-primary">
              <img 
                src="https://images.pexels.com/photos/2067425/pexels-photo-2067425.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=400" 
                alt="Fresh baked crust tartine" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-2 left-2 bg-primary/80 backdrop-blur-sm px-2 py-1 text-[8px] font-mono text-bg-light uppercase">
                ЗРІЗ ТЕХКАРТИ №1
              </div>
            </div>
          </div>

        </div>

        {/* Micro caption and link at section base */}
        <div className="pt-12 mt-12 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[10px] font-mono text-bg-light/40">
          <span>СПОНТАННІ КУЛЬТУРИ MICROCOCCACEAE ТА LACTOBACILLACEAE</span>
          <a href="#standards" className="text-accent hover:underline uppercase tracking-widest">
            Переглянути специфікацію закваски →
          </a>
        </div>

      </div>
    </section>
  );
}
