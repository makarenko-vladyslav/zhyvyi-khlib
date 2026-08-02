"use client";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Products from "@/components/Products";
import Process from "@/components/Process";
import Trust from "@/components/Trust";
import Calculator from "@/components/Calculator";
import Team from "@/components/Team";
import Gallery from "@/components/Gallery";
import VideoSection from "@/components/VideoSection";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/motion";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative">
        
        {/* HERO SECTION */}
        <Reveal>
          <Hero />
        </Reveal>

        {/* INTERSTITIAL 1: Rating / Press ticker strip — Dual-track seamless marquee loop */}
        <Reveal>
          <div className="bg-accent text-white py-4 font-mono text-xs overflow-hidden select-none relative z-20 border-y border-white/10 flex">
            <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite] shrink-0">
              <span className="mx-8">GOOGLE RATING 4.9/5 • 340 ВЕРИФІКОВАНИХ ВІДГУКІВ</span>
              <span className="mx-8">36 ГОДИН ФЕРМЕНТАЦІЇ • БЕЗ КОМЕРЦІЙНИХ ДРІЖДЖІВ</span>
              <span className="mx-8">ЖОРНОВЕ БОРОШНО Т150 WALDNER BIOTECH</span>
              <span className="mx-8">82% ГІДРАТАЦІЯ ТІСТА • ПОДОВИЙ ВИПІК ПРИ 240°C</span>
            </div>
            <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite] shrink-0" aria-hidden="true">
              <span className="mx-8">GOOGLE RATING 4.9/5 • 340 ВЕРИФІКОВАНИХ ВІДГУКІВ</span>
              <span className="mx-8">36 ГОДИН ФЕРМЕНТАЦІЇ • БЕЗ КОМЕРЦІЙНИХ ДРІЖДЖІВ</span>
              <span className="mx-8">ЖОРНОВЕ БОРОШНО Т150 WALDNER BIOTECH</span>
              <span className="mx-8">82% ГІДРАТАЦІЯ ТІСТА • ПОДОВИЙ ВИПІК ПРИ 240°C</span>
            </div>
          </div>
        </Reveal>

        {/* ABOUT / METRICS SECTION */}
        <Reveal>
          <Stats />
        </Reveal>

        {/* INTERSTITIAL 2: Giant Watermark Statement (low-contrast tint) */}
        <Reveal>
          <div className="bg-bg-light py-8 overflow-hidden relative z-10 border-b border-text-main/10 select-none">
            <div className="text-primary/5 text-[9vw] font-display font-bold tracking-tight text-center leading-none uppercase whitespace-nowrap">
              b i o m e t r y • f e r m e n t • c r u s t
            </div>
          </div>
        </Reveal>

        {/* PRODUCTS / PRICE LIST */}
        <Reveal>
          <Products />
        </Reveal>

        {/* INTERSTITIAL 3: Labeled Hairline with micro-rubric */}
        <Reveal>
          <div className="bg-bg-medium text-text-muted py-6 border-b border-text-main/10 relative z-10">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[10px] font-mono tracking-[0.25em] uppercase">
              <span>РОЗДІЛ 02 // МЕХАНІКА ВІДТВОРЕННЯ</span>
              <span className="w-1/3 h-[1px] bg-text-main/10 hidden md:block"></span>
              <span>СТАБІЛЬНІСТЬ ХРОНОЛОГІЇ ВИПІКАННЯ</span>
            </div>
          </div>
        </Reveal>

        {/* TIMELINE PROCESS */}
        <Reveal>
          <Process />
        </Reveal>

        {/* INTERSTITIAL 4: Standalone Oversized Statement Band */}
        <Reveal>
          <div className="bg-primary text-bg-light py-12 relative z-10 border-y border-white/5 overflow-hidden">
            <div className="max-w-5xl mx-auto px-6 text-center">
              <p className="font-display text-2xl md:text-3xl lg:text-4xl italic text-accent font-medium leading-normal">
                «Жива закваска живе безперервно з 2018 року без жодної комерційної добавки»
              </p>
            </div>
          </div>
        </Reveal>

        {/* STANDARDS / PROOF / TESTIMONIALS */}
        <Reveal>
          <Trust />
        </Reveal>

        {/* CALCULATOR */}
        <Reveal>
          <Calculator />
        </Reveal>

        {/* TEAM */}
        <Reveal>
          <Team />
        </Reveal>

        {/* GALLERY */}
        <Reveal>
          <Gallery />
        </Reveal>

        {/* VIDEO SPECIFICATION */}
        <Reveal>
          <VideoSection />
        </Reveal>

        {/* FAQ ACCORDION */}
        <Reveal>
          <FAQ />
        </Reveal>

        {/* BOOKING / CTA FORM */}
        <Reveal>
          <ContactForm />
        </Reveal>

      </main>
      <BottomNav />
      <Footer />
    </>
  );
}
