
"use client";
import { useState, useEffect } from "react";
import { useLocale } from "@/lib/i18n";

interface TestimonialItem {
  quote: string;
  author: string;
  descriptor: string;
}

interface StandardItem {
  title: string;
  desc: string;
}

export default function Trust() {
  const { t } = useLocale();
  const items = t("trust.items") as StandardItem[];
  const testimonials = t("trust.testimonials") as TestimonialItem[];
  
  const [activeSlide, setActiveSlide] = useState(0);

  // Gentle autoplay loop for reviews slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % (testimonials?.length || 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials]);

  return (
    <section id="standards" className="bg-bg-light text-text-main py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Core Layout Architecture: Header left, items grid right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <span className="text-accent text-[11px] font-mono tracking-[0.25em] uppercase block mb-3">
              {String(t("trust.kicker"))}
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-none mb-6">
              {String(t("trust.title"))}
            </h2>
            <div className="w-12 h-[1px] bg-accent mb-8" />
            <p className="text-text-muted text-xs sm:text-sm font-body leading-relaxed max-w-sm">
              Кожна партія супроводжується внутрішнім протоколом оцінки якості. Показники кислотності та пористості реєструються за допомогою цифрових рН-метрів.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {items?.map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-bg-medium/30 border border-text-main/5 flex flex-col gap-3 rounded-sm hover:border-accent/20 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-accent/80 font-bold border border-accent/20 rounded-md px-2 py-0.5">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="text-text-muted text-xs sm:text-sm font-body leading-relaxed pl-10">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* PROOF SYSTEM: Big quote block + dots-driven testimonial carousel */}
        <div className="border-t border-text-main/10 pt-20 max-w-4xl mx-auto">
          
          <div className="relative">
            {/* Massive styled quote glyph */}
            <span className="absolute -top-10 -left-6 font-display text-[8rem] text-accent/15 leading-none select-none pointer-events-none">
              «
            </span>

            {/* Carousel active slide */}
            <div className="relative z-10 min-h-[180px] flex flex-col justify-between">
              <div>
                <p className="font-display text-2xl md:text-3xl font-medium tracking-tight text-primary leading-relaxed italic mb-6">
                  {testimonials?.[activeSlide]?.quote || String(t("trust.quote"))}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
                <div className="font-mono text-[11px] uppercase tracking-wider">
                  <span className="text-accent font-bold">
                    {testimonials?.[activeSlide]?.author || String(t("trust.author"))}
                  </span>
                  <span className="text-text-muted">
                    {" — "}{testimonials?.[activeSlide]?.descriptor || String(t("trust.descriptor"))}
                  </span>
                </div>

                {/* Rating source metrics */}
                <div className="text-[10px] font-mono text-text-muted tracking-wide">
                  {String(t("trust.rating"))}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel dots indicator navigation (Zero buttons, swipe & swipe style) */}
          <div className="flex justify-center gap-2 mt-10">
            {testimonials?.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === idx ? "w-8 bg-accent" : "w-1.5 bg-text-main/10 hover:bg-text-main/30"
                }`}
                aria-label={`Go to testimonial slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
