"use client";
import { useState, useEffect } from "react";
import { useLocale } from "@/lib/i18n";
import pricing from "@/lib/pricing.json";

export default function Calculator() {
  const { t } = useLocale();
  
  // States
  const [weight, setWeight] = useState(2);
  const [flour, setFlour] = useState("tartine");
  const [frequency, setFrequency] = useState("single");
  const [price, setPrice] = useState(0);

  // Live price estimation logic
  useEffect(() => {
    const base = pricing.basePricePerKg;
    const modifier = pricing.flourModifiers[flour as keyof typeof pricing.flourModifiers] || 1.0;
    const discount = pricing.subscriptionDiscounts[frequency as keyof typeof pricing.subscriptionDiscounts] || 1.0;
    
    const estimated = base * weight * modifier * discount;
    setPrice(Math.round(estimated));
  }, [weight, flour, frequency]);

  return (
    <section id="calculator" className="bg-bg-medium text-text-main py-24 relative overflow-hidden">
      {/* Visual background element */}
      <div className="absolute inset-0 bg-radial-gradient from-accent/5 via-transparent to-transparent opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        
        {/* Centered Heading */}
        <div className="text-center mb-16">
          <span className="text-accent text-xs font-mono tracking-widest uppercase block mb-3">
            {String(t("calculator.kicker"))}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight text-primary">
            {String(t("calculator.title"))}
          </h2>
        </div>

        {/* Clean Opaque Calculation Card on Warm Light Base */}
        <div className="bg-bg-light border border-text-main/10 p-8 md:p-12 shadow-xl rounded-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            
            {/* Weight Slider column */}
            <div className="flex flex-col justify-center">
              <label className="text-xs font-mono tracking-wider text-text-muted uppercase mb-3 flex justify-between">
                <span>{String(t("calculator.weight_label"))}</span>
                <span className="text-accent font-bold">{weight} KG</span>
              </label>
              <input
                type="range"
                min={pricing.minKg}
                max={pricing.maxKg}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full accent-accent bg-text-main/10 h-1.5 rounded-lg cursor-pointer appearance-none"
              />
              <div className="flex justify-between text-[9px] text-text-muted/60 font-mono mt-2">
                <span>{pricing.minKg} KG</span>
                <span>12 KG</span>
                <span>{pricing.maxKg} KG</span>
              </div>
            </div>

            {/* Selector list elements */}
            <div className="flex flex-col gap-6">
              
              {/* Sourdough Select type */}
              <div>
                <label className="text-xs font-mono tracking-wider text-text-muted uppercase block mb-2">
                  {String(t("calculator.flour_label"))}
                </label>
                <select
                  value={flour}
                  onChange={(e) => setFlour(e.target.value)}
                  className="w-full bg-bg-light border border-text-main/15 p-3 text-sm font-body text-text-main rounded-sm focus:border-accent focus:outline-none"
                >
                  <option value="tartine">Тартин Пшеничний (82% H2O)</option>
                  <option value="rye">Житній Делікатний (75% H2O)</option>
                  <option value="borodino">Бородинський Спецпомол (72% H2O)</option>
                  <option value="spelta">Стародавня Спельта (80% H2O)</option>
                  <option value="seeded">Львівський Насіннєвий (84% H2O)</option>
                </select>
              </div>

              {/* Delivery Frequency Option elements */}
              <div>
                <label className="text-xs font-mono tracking-wider text-text-muted uppercase block mb-2">
                  {String(t("calculator.freq_label"))}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFrequency("single")}
                    className={`py-2 px-3 text-xs font-body rounded-sm border transition-all ${
                      frequency === "single"
                        ? "bg-accent border-accent text-white"
                        : "border-text-main/15 hover:border-text-main/30 text-text-muted"
                    }`}
                  >
                    {String(t("calculator.single_option"))}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency("weekly")}
                    className={`py-2 px-3 text-xs font-body rounded-sm border transition-all ${
                      frequency === "weekly"
                        ? "bg-accent border-accent text-white"
                        : "border-text-main/15 hover:border-text-main/30 text-text-muted"
                    }`}
                  >
                    {String(t("calculator.weekly_option"))}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency("biweekly")}
                    className={`py-2 px-3 text-xs font-body rounded-sm border transition-all ${
                      frequency === "biweekly"
                        ? "bg-accent border-accent text-white"
                        : "border-text-main/15 hover:border-text-main/30 text-text-muted"
                    }`}
                  >
                    {String(t("calculator.biweekly_option"))}
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Pricing calculation outputs */}
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-text-main/10 gap-6">
            <div className="text-center sm:text-left">
              <span className="text-xs font-mono text-text-muted uppercase block mb-1">
                {String(t("calculator.result_label"))}
              </span>
              <span className="font-display text-4xl md:text-5xl font-bold text-accent tracking-tight">
                {price} <span className="text-xl font-body font-normal text-text-main">{pricing.currency}</span>
              </span>
            </div>

            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded-sm text-center"
            >
              {String(t("calculator.cta"))}
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
