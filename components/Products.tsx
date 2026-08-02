"use client";
import { useState } from "react";
import { useLocale } from "@/lib/i18n";

interface ProductItem {
  id: string;
  category: string;
  name: string;
  price: string;
  desc: string;
  specs: string;
  tag: string;
}

export default function Products() {
  const { t } = useLocale();
  const items = t("products.items") as ProductItem[];
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "УСІ ТЕХКАРТИ" },
    { id: "wheat", label: String(t("products.categories.wheat")) },
    { id: "rye", label: String(t("products.categories.rye")) },
    { id: "special", label: String(t("products.categories.special")) }
  ];

  const filteredItems = activeCategory === "all" 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <section id="catalog" className="bg-bg-light text-text-main py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block with scale contrast */}
        <div className="max-w-3xl mb-16">
          <span className="text-accent text-[11px] font-mono tracking-[0.25em] uppercase block mb-3">
            {String(t("products.kicker"))}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-none mb-6">
            {String(t("products.title"))}
          </h2>
          <p className="text-text-muted text-xs sm:text-sm font-body leading-relaxed max-w-xl">
            {String(t("products.subtitle"))}
          </p>
        </div>

        {/* Category Labels filter buttons */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-text-main/10 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-[10px] font-mono tracking-widest uppercase transition-all rounded-sm border ${
                activeCategory === cat.id
                  ? "bg-primary border-primary text-white"
                  : "border-text-main/10 hover:border-text-main/30 text-text-muted"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid / Rows System with micro-serif index labels and neat micro-typography */}
        <div className="flex flex-col border-t border-text-main/10 mb-12">
          {filteredItems?.map((item, idx) => {
            const isSignature = item.id === "tartine"; // Highlighted uniquely
            return (
              <div
                key={item.id}
                className={`group border-b border-text-main/10 py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start transition-all duration-300 px-4 -mx-4 ${
                  isSignature 
                    ? "bg-bg-medium/40" 
                    : "hover:bg-bg-medium/20"
                }`}
              >
                {/* Index Column with subtle editorial italicized superscript */}
                <div className="md:col-span-1 text-[11px] font-mono text-accent/80 pt-1.5 flex items-center gap-1.5">
                  <span className="font-mono">0{idx + 1}</span>
                  {isSignature && (
                    <sup className="font-display italic text-accent text-[13px] font-medium leading-none select-none">
                      sig
                    </sup>
                  )}
                </div>

                {/* Main Product Info Column */}
                <div className="md:col-span-6 flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="hidden md:inline-block text-[9px] tracking-[0.15em] text-accent font-mono border-b border-accent uppercase">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-text-muted text-xs sm:text-sm font-body leading-relaxed max-w-xl">
                    {item.desc}
                  </p>
                </div>

                {/* Specs column */}
                <div className="md:col-span-3 text-[10px] font-mono text-text-main/75 pt-1.5 md:text-right">
                  {item.specs}
                </div>

                {/* Dotted leader & Price */}
                <div className="md:col-span-2 flex justify-between md:justify-end items-center gap-4">
                  <div className="w-full h-[1px] border-b border-dotted border-text-main/20 md:hidden" aria-hidden="true" />
                  <span className="font-display text-2xl md:text-3xl font-bold text-primary tracking-tight tabular-nums whitespace-nowrap">
                    {item.price} <span className="text-xs font-mono font-normal text-text-muted">UAH</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote & Technical info details panel */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pt-6 border-t border-text-main/5 text-[10px] font-mono text-text-muted">
          <span>* БАЗОВІ ЦІНИ РОЗРАХОВАНО ЗА БУХАНКУ МАСОЮ 700 Г.</span>
          <a href="#calculator" className="text-accent uppercase hover:underline tracking-widest">
            Розрахувати індивідуальну масу у калькуляторі →
          </a>
        </div>

      </div>
    </section>
  );
}
