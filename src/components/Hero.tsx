"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Hero() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="relative min-h-dvh flex items-end overflow-hidden">
      {/* Background image */}
      <Image
        src="/hero-rig.jpg"
        alt="Tony Perry lawn care equipment"
        fill
        className="object-cover object-center"
        priority
        quality={85}
      />

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/50 to-transparent" />

      {/* Grain */}
      <div className="grain absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 lg:px-10 pb-16 md:pb-24 pt-32">
        <div className="max-w-[640px]">
          <div className="reveal-hidden flex items-center gap-3 mb-6">
            <div className="w-10 h-[2px] bg-amber" />
            <span className="text-amber text-[0.72rem] tracking-[3px] uppercase font-semibold">
              General Contractor
            </span>
          </div>

          <h1 className="reveal-hidden reveal-delay-1 font-[family-name:var(--font-dm-serif)] text-cream leading-[1.05] mb-6 text-[clamp(2.8rem,6.5vw,4.6rem)]">
            Quality Work,<br />
            <span className="text-amber">Honest Prices</span>
          </h1>

          <p className="reveal-hidden reveal-delay-2 text-cream-dark/90 text-[1.08rem] font-light leading-[1.75] max-w-[480px] mb-10">
            From lawn care to roofing, bathroom remodels to snow removal &mdash;
            Tony Perry delivers top quality craftsmanship at competitive rates
            for every project, every season.
          </p>

          <div className="reveal-hidden reveal-delay-3 flex gap-4 flex-wrap">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 bg-amber text-green-deep px-8 py-4 text-[0.82rem] font-semibold tracking-[1.5px] uppercase
                hover:bg-amber-light hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(200,148,62,0.3)] transition-all duration-400"
            >
              Get a Free Estimate
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a
              href="tel:5022623093"
              className="inline-flex items-center gap-2.5 border-[1.5px] border-cream/30 text-cream px-8 py-4 text-[0.82rem] font-semibold tracking-[1.5px] uppercase
                hover:border-cream/60 hover:bg-cream/5 transition-all duration-400"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Call Now
            </a>
          </div>
        </div>

        {/* Quick stats bar */}
        <div className="reveal-hidden reveal-delay-4 mt-14 pt-8 border-t border-cream/10 flex gap-8 md:gap-14 flex-wrap">
          {[
            ["Owner Operated", "Direct communication on every job"],
            ["Year-Round Service", "Lawn care to snow removal"],
            ["Competitive Rates", "Quality work, honest pricing"],
          ].map(([title, sub]) => (
            <div key={title}>
              <div className="text-cream text-[0.85rem] font-medium">{title}</div>
              <div className="text-cream-dark/60 text-[0.78rem] font-light mt-0.5">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
