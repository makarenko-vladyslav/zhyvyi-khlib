"use client";
import { useLocale } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-bg-light pt-32 pb-16">
      
      {/* 1. Watermark background layer (Giant decorative type) */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display text-[26vw] font-bold text-primary/[0.02] uppercase tracking-tighter leading-none whitespace-nowrap">
          FERMENT
        </span>
      </div>

      {/* 2. Background video & stacked scrim layers */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.pexels.com/videos/30596349/pexels-photo-30596349.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.08] z-0"
      >
        <source src="https://videos.pexels.com/video-files/30596349/13100900_1280_720_25fps.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-bg-light/95 via-bg-light/70 to-bg-light z-0" />
      <div className="absolute inset-0 bg-accent/[0.02] mix-blend-multiply z-0" />

      {/* 3. Hero content wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-text-main flex flex-col items-center flex-grow justify-center">
        
        {/* Raw elegant monospaced kicker paired with delicate top/bottom hairlines */}
        <div className="border-y border-text-main/15 py-2 px-8 mb-6">
          <span className="text-accent text-[11px] font-mono tracking-[0.4em] uppercase block">
            {String(t("hero.kicker"))}
          </span>
        </div>

        {/* Poster H1 with one italic styled serif word */}
        <h1 className="font-display text-[2.75rem] sm:text-[4.5rem] md:text-[6.5rem] lg:text-[8rem] leading-[0.95] tracking-tighter font-semibold max-w-5xl mb-8 text-primary">
          {String(t("hero.headline_start"))}{" "}
          <span className="italic font-normal text-accent block sm:inline">{String(t("hero.headline_italic"))}</span>{" "}
          <span className="block sm:inline">{String(t("hero.headline_end"))}</span>
        </h1>

        {/* Fact-based subcopy with explicit line wrap columns */}
        <p className="font-body text-sm sm:text-base md:text-lg text-text-muted max-w-2xl leading-relaxed mb-12">
          {String(t("hero.subtitle"))}
        </p>

        {/* Interactive CTA buttons block — point primary CTA directly to booking */}
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto items-center mb-16">
          <a
            href="#contact"
            className="w-full sm:w-auto px-10 py-4.5 bg-accent hover:bg-accent-hover text-white font-mono text-xs tracking-widest uppercase transition-all duration-300 shadow-xl shadow-accent/20 rounded-sm text-center"
          >
            {String(t("hero.cta_primary"))}
          </a>
          <a
            href="#standards"
            className="w-full sm:w-auto text-text-muted hover:text-text-main font-mono text-xs tracking-widest uppercase transition-all duration-300 py-3 text-center border-b border-transparent hover:border-accent"
          >
            {String(t("hero.cta_secondary"))}
          </a>
        </div>

        {/* 3-item metadata strip (Hours, Location, Score) with hairline separators */}
        <div className="w-full max-w-4xl border-y border-text-main/10 py-4 flex flex-col sm:flex-row justify-around items-center gap-4 text-[10px] font-mono text-text-muted tracking-wider">
          <span>08:00 – 20:00 • ЩОДЕННИЙ ВИПІК</span>
          <span className="hidden sm:inline w-[1px] h-3 bg-text-main/10"></span>
          <span>ЛЬВІВ, ПЛ. РИНОК 12</span>
          <span className="hidden sm:inline w-[1px] h-3 bg-text-main/10"></span>
          <span>РЕЙТИНГ 4.9/5 • GOOGLE MAPS</span>
        </div>

      </div>

      {/* Flanking mini-copy columns (Absolute left/right decorative layers) */}
      <div className="hidden xl:flex absolute bottom-24 left-12 w-64 flex-col gap-2 text-text-muted/60 font-mono text-[9px] leading-relaxed select-none">
        <span className="text-accent/80 font-semibold uppercase">ПРОФІЛЬ ТЕХНОЛОГІЇ //</span>
        <span>82% гідратація тіста забезпечує вологий м'якуш з великою відкритою пористістю.</span>
      </div>

      <div className="hidden xl:flex absolute bottom-24 right-12 w-64 flex-col gap-2 text-text-muted/60 font-mono text-[9px] leading-relaxed text-right select-none">
        <span className="text-accent/80 font-semibold uppercase">// БІОХІМІЧНА СТАБІЛЬНІСТЬ</span>
        <span>36 годин ферментації повністю деструктурують фітинову кислоту та глютен.</span>
      </div>

      {/* Floating text-only spinning badge/seal (No glyphs, absolute top-32 right-12) */}
      <div className="hidden lg:block absolute top-32 right-12 z-20 pointer-events-none select-none">
        <div className="relative w-28 h-28 flex items-center justify-center animate-spin-slow text-[9px] font-mono tracking-widest text-accent/80">
          <svg className="absolute w-full h-full" viewBox="0 0 100 100">
            <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
            <text fill="currentColor">
              <textPath href="#circlePath">ЛАБОРАТОРІЯ • КРАФТ • ЗАКВАСКА • </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* Micro-alignment Scroll Indicator Cue (Strict placement rule) */}
      <div className="relative mt-auto flex flex-col items-center pointer-events-none z-10 select-none">
        <span className="text-[8px] tracking-[0.5em] font-mono text-text-muted/50 mb-3 block">SCROLL</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-accent to-transparent" />
      </div>

    </section>
  );
}
