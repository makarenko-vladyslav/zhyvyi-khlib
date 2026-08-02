
"use client";
import { useLocale } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-24 pb-12 relative overflow-hidden border-t border-white/10 z-20">
      
      {/* Dynamic giant background brand watermark bleeding off the bottom edge */}
      <div 
        className="absolute bottom-0 left-0 right-0 pointer-events-none select-none z-0 overflow-hidden leading-none h-[12vw]"
        aria-hidden="true"
      >
        <span className="font-display font-bold text-[15vw] text-white/[0.02] uppercase tracking-tighter block text-center translate-y-[20%]">
          ЖИВИЙ ХЛІБ
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Core footer directory architecture */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 items-start">
          
          {/* Brand presentation column */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl tracking-widest uppercase">ЖИВИЙ ХЛІБ</span>
              <span className="text-[8px] font-mono tracking-[0.45em] uppercase opacity-75">SOURDOUGH LAB</span>
            </div>
            <p className="text-bg-light/60 text-xs font-body leading-relaxed max-w-sm">
              Лабораторний підхід до випікання традиційного хліба на заквасці. Стабільні параметри вологості та тривалий життєвий цикл кожної партії випічки.
            </p>
          </div>

          {/* Quick links directory */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="font-mono text-xs text-accent tracking-wider uppercase font-semibold">НАВІГАЦІЯ</span>
            <div className="flex flex-col gap-2.5 text-xs font-body text-bg-light/80">
              <a href="#catalog" className="hover:text-accent transition-colors">{String(t("nav.catalog"))}</a>
              <a href="#process" className="hover:text-accent transition-colors">{String(t("nav.process"))}</a>
              <a href="#standards" className="hover:text-accent transition-colors">{String(t("nav.standards"))}</a>
              <a href="#faq" className="hover:text-accent transition-colors">{String(t("nav.faq"))}</a>
            </div>
          </div>

          {/* Contact details directory */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="font-mono text-xs text-accent tracking-wider uppercase font-semibold">КОНТАКТИ ЛАБИ</span>
            <div className="flex flex-col gap-2 text-xs font-mono text-bg-light/80">
              <span>Львів, площа Ринок, 12</span>
              <span>+38 032 200 02 00</span>
              <span>lab@zhyvyikhlib.lviv.ua</span>
            </div>
          </div>

          {/* Maps integration module */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <span className="font-mono text-xs text-accent tracking-wider uppercase font-semibold">ГЕОЛОКАЦІЯ</span>
            <div className="h-24 bg-white/5 border border-white/10 rounded-sm overflow-hidden relative">
              <iframe
                src="https://www.google.com/maps?q=Львів, площа Ринок, 12&output=embed"
                className="w-full h-full opacity-60 hover:opacity-100 transition-opacity border-0"
                loading="lazy"
                title="Google Maps Location - Ploshcha Rynok Lviv"
              />
            </div>
          </div>

        </div>

        {/* Social link row as TEXT links only */}
        <div className="border-t border-white/5 py-6 flex flex-wrap gap-6 justify-center sm:justify-start text-[10px] font-mono tracking-widest text-bg-light/50 uppercase">
          <a href="https://instagram.com" className="hover:text-accent transition-colors">INSTAGRAM</a>
          <span>•</span>
          <a href="https://facebook.com" className="hover:text-accent transition-colors">FACEBOOK</a>
          <span>•</span>
          <a href="https://telegram.org" className="hover:text-accent transition-colors">TELEGRAM</a>
        </div>

        {/* Legal, studio credits, and brand credit line */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] text-bg-light/40 font-mono">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <span>&copy; 2018–{year} ЖИВИЙ ХЛІБ. ВСІ ПРАВА ЗАХИЩЕНІ.</span>
            <span className="text-[8px] opacity-75">ВИПЕЧЕНО У ЛЬВОВІ З ПОВАГОЮ ДО БІОЛОГІЇ ЗЕРНА.</span>
          </div>
          <span>
            Розроблено{" "}
            <a
              href="https://makarich.framer.website"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Студія Тест
            </a>
          </span>
        </div>

      </div>
    </footer>
  );
}
