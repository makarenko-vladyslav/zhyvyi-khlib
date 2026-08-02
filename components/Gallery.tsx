
"use client";
import { useLocale } from "@/lib/i18n";

export default function Gallery() {
  const { t } = useLocale();

  // Masonry metrics array
  const photos = [
    { seed: "crumb", size: "col-span-12 md:col-span-8", ratio: "aspect-[16/9]" },
    { seed: "mill", size: "col-span-12 md:col-span-4", ratio: "aspect-[4/5]" },
    { seed: "hearth", size: "col-span-12 md:col-span-4", ratio: "aspect-[4/5]" },
    { seed: "dough", size: "col-span-12 md:col-span-8", ratio: "aspect-[16/9]" }
  ];

  return (
    <section className="bg-bg-medium/40 py-24 border-y border-text-main/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section title */}
        <div className="max-w-xl mb-16">
          <span className="text-accent text-xs font-mono tracking-widest uppercase block mb-3">
            АРХІВ КРАФТУ // GALLERY
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Фіксація мікроструктури хліба
          </h2>
        </div>

        {/* Density Grid Image Masonry */}
        <div className="grid grid-cols-12 gap-6">
          {photos.map((photo, idx) => (
            <div
              key={idx}
              className={`${photo.size} overflow-hidden rounded-sm border border-text-main/5 relative group`}
            >
              {/* Photo component */}
              <div className={`${photo.ratio} w-full relative`}>
                <img
                  src={`https://picsum.photos/seed/bakeryphoto-metric-${photo.seed}/1000/700`}
                  alt={`Sourdough metrology specimen ${idx + 1}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement?.classList.add("img-fallback");
                  }}
                />
              </div>

              {/* Data mask layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white font-mono text-[10px] tracking-wider uppercase">
                  АНАЛІТИЧНИЙ ЗРІЗ // SPECIMEN_{photo.seed.toUpperCase()}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
