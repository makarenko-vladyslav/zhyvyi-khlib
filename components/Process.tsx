
"use client";
import { useLocale } from "@/lib/i18n";

interface StepItem {
  time: string;
  title: string;
  desc: string;
}

export default function Process() {
  const { t } = useLocale();
  const steps = t("process.steps") as StepItem[];

  return (
    <section id="process" className="bg-bg-medium text-text-main py-24 relative overflow-hidden border-b border-text-main/10 z-10">
      
      {/* Decorative vertical hairline axis background */}
      <div className="absolute left-[34px] sm:left-1/2 top-0 bottom-0 w-[1px] bg-text-main/10 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="max-w-2xl mx-auto text-center mb-20">
          <span className="text-accent text-[11px] font-mono tracking-[0.25em] uppercase block mb-3">
            {String(t("process.kicker"))}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            {String(t("process.title"))}
          </h2>
        </div>

        {/* Timeline Sequence Columns - Compact, zero-void design */}
        <div className="relative flex flex-col gap-12 sm:gap-16">
          {steps?.map((step, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={idx}
                className={`relative flex flex-col sm:flex-row items-stretch w-full ${
                  isEven ? "sm:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline node node indicator */}
                <div className="absolute left-[10px] sm:left-1/2 top-4 -translate-x-[6px] sm:-translate-x-1.5 w-3 h-3 rounded-full bg-accent border-4 border-bg-medium z-10" />

                {/* Timing card content */}
                <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-12 flex flex-col">
                  <div className={`p-6 bg-bg-light border border-text-main/5 shadow-sm rounded-sm flex flex-col h-full justify-between ${
                    isEven ? "sm:text-right sm:items-end" : "sm:text-left sm:items-start"
                  }`}>
                    <div>
                      <span className="font-mono text-accent text-xs block mb-2 font-semibold">
                        {step.time}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold mb-3 tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-text-muted text-xs sm:text-sm font-body leading-relaxed max-w-md">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block w-1/2" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
