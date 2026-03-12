"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} id="about" className="relative py-24 md:py-32 px-6 bg-warm-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <div className="reveal-hidden anim-slide-right relative">
            <div className="img-zoom rounded-lg overflow-hidden relative aspect-[4/3]">
              <Image
                src="/house-exterior.jpg"
                alt="Tony Perry property work"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-4 md:right-6 bg-green-deep text-cream p-5 rounded-lg shadow-[0_12px_40px_rgba(0,0,0,0.2)] z-10">
              <div className="font-[family-name:var(--font-dm-serif)] text-amber text-[2rem] leading-none">100%</div>
              <div className="text-cream-dark/80 text-[0.72rem] tracking-[1.5px] uppercase font-medium mt-1">Owner Operated</div>
            </div>
          </div>

          {/* Content side */}
          <div>
            <div className="reveal-hidden flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-amber" />
              <span className="text-amber text-[0.7rem] tracking-[3px] uppercase font-semibold">
                About Tony
              </span>
            </div>

            <h2 className="reveal-hidden reveal-delay-1 font-[family-name:var(--font-dm-serif)] text-green-deep text-[clamp(2rem,4vw,2.8rem)] leading-[1.15] mb-6">
              A Contractor You Can<br />
              <em className="text-green-light">Actually Trust</em>
            </h2>

            <div className="reveal-hidden reveal-delay-2 space-y-4 text-text-light text-[0.95rem] font-light leading-[1.8] mb-8">
              <p>
                I&apos;m a contractor looking to take on more projects for the upcoming year.
                We provide top quality work at competitive rates — no shortcuts, no surprises.
              </p>
              <p>
                As a local owner-operator, you deal directly with me on every project. That means
                clear communication, reliable scheduling, and accountability from start to finish.
                Whether it&apos;s a full bathroom remodel or clearing your driveway after a storm,
                I bring the same level of care.
              </p>
            </div>

            <div className="reveal-hidden reveal-delay-3 grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: "M9 12l2 2 4-4", label: "Licensed & Insured" },
                { icon: "M12 8v4l3 3", label: "On-Time, Every Time" },
                { icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2", label: "Direct Communication" },
                { icon: "M12 2L2 7l10 5 10-5-10-5z", label: "Quality Materials" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-green-deep/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-light">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-text text-[0.85rem] font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="reveal-hidden reveal-delay-4 inline-flex items-center gap-2 text-green-deep text-[0.82rem] font-semibold tracking-[1px] uppercase
                hover:text-amber transition-colors duration-300 group"
            >
              Let&apos;s Talk About Your Project
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
