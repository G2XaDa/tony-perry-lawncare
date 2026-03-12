"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const featured = [
  {
    title: "Lawn Care & Landscaping",
    desc: "Complete mowing, edging, trimming, and landscape maintenance. We keep your property looking sharp from spring through fall.",
    image: "/hero-rig.jpg",
  },
  {
    title: "Roofing & Exterior",
    desc: "Metal and shingle roofing, siding, painting — full exterior services to protect and transform your home.",
    image: "/roofing-work.jpg",
  },
  {
    title: "Snow Removal",
    desc: "Reliable, prompt snow clearing for driveways, walkways, and lots. We show up so you don't have to worry.",
    image: "/snow-removal.jpg",
  },
];

const allServices = [
  "Flooring (Hardwood, LVP, Carpet)",
  "Bathroom Remodels",
  "Tile Work (Floors, Backsplash, Walls)",
  "Drywall (Hang & Finish)",
  "Framing",
  "Roofing (Metal & Shingles)",
  "Interior & Exterior Painting",
  "Landscaping",
  "Siding",
  "Fences",
  "Decks",
  "Tree Removal",
  "Property Clean Up",
  "Snow Removal",
  "And More...",
];

export default function Services() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} id="services" className="relative py-24 md:py-32 px-6 bg-warm-white">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <div>
            <div className="reveal-hidden flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-amber" />
              <span className="text-amber text-[0.7rem] tracking-[3px] uppercase font-semibold">
                What We Do
              </span>
            </div>
            <h2 className="reveal-hidden reveal-delay-1 font-[family-name:var(--font-dm-serif)] text-green-deep text-[clamp(2.2rem,4.5vw,3.2rem)] leading-[1.15]">
              Built to Handle<br />
              <em className="text-green-light">Any Project</em>
            </h2>
          </div>
          <p className="reveal-hidden reveal-delay-2 text-text-light max-w-[400px] font-light leading-relaxed text-[0.95rem] md:text-right">
            From small repairs to full remodels, outdoor work to interior finishes — we bring the same quality and care to every job.
          </p>
        </div>

        {/* Featured cards with images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
          {featured.map((s, i) => (
            <div
              key={s.title}
              className={`reveal-hidden reveal-delay-${i + 3} group card-line relative bg-cream rounded-lg overflow-hidden
                hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(26,58,42,0.1)] transition-all duration-500`}
            >
              <div className="img-zoom h-48 relative">
                <Image src={s.image} alt={s.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-dm-serif)] text-green-deep text-[1.2rem] mb-2">
                  {s.title}
                </h3>
                <p className="text-text-light text-[0.85rem] leading-relaxed font-light">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full services list */}
        <div className="relative bg-green-deep rounded-lg p-10 md:p-14 grain overflow-hidden">
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-start gap-10">
              <div className="md:w-1/3 shrink-0">
                <h3 className="reveal-hidden font-[family-name:var(--font-dm-serif)] text-cream text-[1.8rem] leading-tight mb-3">
                  Full Service<br />Contractor
                </h3>
                <p className="reveal-hidden reveal-delay-1 text-cream-dark/70 text-[0.9rem] font-light leading-relaxed">
                  Whatever your property needs, we&apos;ve got the skills and equipment to get it done right.
                </p>
              </div>
              <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
                {allServices.map((s, i) => (
                  <div
                    key={s}
                    className={`reveal-hidden reveal-delay-${Math.min(i + 2, 12)} flex items-center gap-2.5 py-2 border-b border-cream/8`}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-amber shrink-0" />
                    <span className="text-cream/85 text-[0.85rem] font-light">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
