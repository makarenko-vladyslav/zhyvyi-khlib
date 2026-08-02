
"use client";
import { useLocale } from "@/lib/i18n";

export default function BottomNav() {
  const { t } = useLocale();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-primary/95 backdrop-blur-md border-t border-white/10 text-white py-3.5 px-4 shadow-xl">
      <div className="flex justify-around items-center text-[10px] tracking-wider uppercase font-mono font-semibold">
        <a href="#catalog" className="flex flex-col items-center gap-1 hover:text-accent transition-colors">
          <span>{String(t("nav.catalog"))}</span>
        </a>
        <a href="#process" className="flex flex-col items-center gap-1 hover:text-accent transition-colors">
          <span>{String(t("nav.process"))}</span>
        </a>
        <a href="#standards" className="flex flex-col items-center gap-1 hover:text-accent transition-colors">
          <span>{String(t("nav.standards"))}</span>
        </a>
        <a href="#contact" className="flex flex-col items-center gap-1 text-accent hover:text-white transition-colors">
          <span>{String(t("nav.contact"))}</span>
        </a>
      </div>
    </nav>
  );
}
