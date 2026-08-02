
"use client";
import { useLocale } from "@/lib/i18n";

export default function VideoSection() {
  const { t } = useLocale();

  return (
    <section className="bg-primary text-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Asymmetrical columns: video left, analytical explanation right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* HTML5 video element */}
          <div className="lg:col-span-7 relative border border-white/10 rounded-sm overflow-hidden shadow-2xl">
            <video
              controls
              playsInline
              preload="none"
              poster="https://images.pexels.com/videos/6560778/bread-cookie-dough-factory-6560778.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200"
              className="w-full h-auto aspect-video object-cover"
            >
              <source src="https://videos.pexels.com/video-files/6560778/6560778-hd_1280_720_25fps.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Explanation block */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-accent text-xs font-mono tracking-widest uppercase block">
              {String(t("video.kicker"))}
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight text-bg-light">
              {String(t("video.title"))}
            </h2>
            <p className="text-bg-light/70 text-sm font-body leading-relaxed">
              {String(t("video.desc"))}
            </p>

            {/* Metrics Checklist using clean text boundaries */}
            <div className="border-t border-white/10 pt-6 flex flex-col gap-3 font-mono text-xs text-bg-light/80">
              <div className="flex justify-between">
                <span>М'ЯКУШКА (crumb pore metrics):</span>
                <span className="text-accent">ВІДКРИТА ПОРИСТІСТЬ</span>
              </div>
              <div className="flex justify-between">
                <span>СКОРИНКА (caramelization rate):</span>
                <span className="text-accent">2.5 ММ СТАНДАРТ</span>
              </div>
              <div className="flex justify-between">
                <span>ПОВЕРХНЕВИЙ НАТЯГ ТІСТА:</span>
                <span className="text-accent">МАКСИМАЛЬНИЙ</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
