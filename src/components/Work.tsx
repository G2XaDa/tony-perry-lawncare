"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  { src: "/deck-build.jpg", label: "Deck Construction", category: "Decks" },
  { src: "/house-exterior.jpg", label: "Exterior & Landscaping", category: "Exterior" },
  { src: "/roofing-work.jpg", label: "Roofing & Deck Work", category: "Roofing" },
  { src: "/snow-removal.jpg", label: "Snow Removal", category: "Snow" },
  { src: "/property-cleanup.jpg", label: "Property Clean Up", category: "Clean Up" },
  { src: "/hero-rig.jpg", label: "Lawn Care Equipment", category: "Lawn Care" },
];

export default function Work() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} id="work" className="relative py-24 md:py-32 px-6 bg-cream">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal-hidden flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-amber" />
            <span className="text-amber text-[0.7rem] tracking-[3px] uppercase font-semibold">
              Our Work
            </span>
            <div className="w-8 h-[2px] bg-amber" />
          </div>
          <h2 className="reveal-hidden reveal-delay-1 font-[family-name:var(--font-dm-serif)] text-green-deep text-[clamp(2.2rem,4.5vw,3.2rem)] leading-tight mb-4">
            See It for <em>Yourself</em>
          </h2>
          <p className="reveal-hidden reveal-delay-2 text-text-light max-w-[480px] mx-auto font-light leading-relaxed text-[0.95rem]">
            Real projects, real results. Here&rsquo;s a look at what we do out in the field.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {projects.map((p, i) => (
            <div
              key={p.src}
              className={`reveal-hidden anim-scale reveal-delay-${i + 3} group img-zoom relative rounded-lg overflow-hidden cursor-pointer
                ${i === 0 ? "row-span-2 aspect-auto min-h-[300px] md:min-h-0" : "aspect-[4/3]"}`}
            >
              <Image src={p.src} alt={p.label} fill className="object-cover" />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <div>
                  <span className="text-amber text-[0.65rem] tracking-[2px] uppercase font-semibold">{p.category}</span>
                  <h4 className="text-cream font-[family-name:var(--font-dm-serif)] text-lg mt-0.5">{p.label}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
