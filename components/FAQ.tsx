
"use client";
import { useLocale } from "@/lib/i18n";

interface FAQItem {
  q: string;
  a: string;
}

export default function FAQ() {
  const { t } = useLocale();
  const items = t("faq.items") as FAQItem[];

  return (
    <section id="faq" className="bg-bg-light text-text-main py-24 border-b border-text-main/10">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-accent text-xs font-mono tracking-widest uppercase block mb-3">
            {String(t("faq.kicker"))}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            {String(t("faq.title"))}
          </h2>
        </div>

        {/* HTML5 Details Accordion Layout (Native, high performance) */}
        <div className="flex flex-col border-t border-text-main/10">
          {items?.map((item, idx) => (
            <details
              key={idx}
              className="group border-b border-text-main/10 py-6 focus:outline-none"
            >
              <summary className="flex justify-between items-center cursor-pointer list-none font-display text-xl sm:text-2xl font-bold tracking-tight pr-4 hover:text-accent transition-colors select-none">
                <span>{item.q}</span>
                {/* Clean inline CSS-controlled disclosure marker */}
                <span className="text-accent font-mono text-lg transition-transform group-open:rotate-45 block">
                  +
                </span>
              </summary>
              <div className="mt-4 text-text-muted text-sm font-body leading-relaxed max-w-3xl pl-4 border-l border-accent/30">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
}
