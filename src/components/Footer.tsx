"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const serviceLinks = [
  "Lawn Care",
  "Roofing",
  "Decks & Fences",
  "Flooring",
  "Bathroom Remodels",
  "Snow Removal",
  "Painting",
  "Tree Removal",
];

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <footer ref={ref} className="bg-charcoal px-6 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-cream/8">
          {/* Brand */}
          <div className="reveal-hidden sm:col-span-2 lg:col-span-1">
            <div className="font-[family-name:var(--font-dm-serif)] text-cream text-xl mb-3">
              Tony Perry
            </div>
            <p className="text-cream-dark/50 text-[0.85rem] font-light leading-relaxed max-w-[280px] mb-5">
              General contractor providing top quality work at competitive rates.
              Serving the local community year-round.
            </p>
            <a
              href="tel:5022623093"
              className="inline-flex items-center gap-2 bg-amber/15 text-amber px-4 py-2 rounded-md text-[0.78rem] font-medium tracking-wide hover:bg-amber/25 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              (502) 262-3093
            </a>
          </div>

          {/* Quick Links */}
          <div className="reveal-hidden reveal-delay-1">
            <h4 className="text-cream text-[0.72rem] tracking-[2px] uppercase font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-cream-dark/50 text-[0.85rem] font-light hover:text-amber transition-colors duration-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="reveal-hidden reveal-delay-2">
            <h4 className="text-cream text-[0.72rem] tracking-[2px] uppercase font-semibold mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-cream-dark/50 text-[0.85rem] font-light hover:text-amber transition-colors duration-300">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="reveal-hidden reveal-delay-3">
            <h4 className="text-cream text-[0.72rem] tracking-[2px] uppercase font-semibold mb-4">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <div className="text-cream-dark/40 text-[0.7rem] tracking-[1px] uppercase font-medium mb-0.5">Phone</div>
                <a href="tel:5022623093" className="text-cream/80 text-[0.9rem] hover:text-amber transition-colors">(502) 262-3093</a>
              </li>
              <li>
                <div className="text-cream-dark/40 text-[0.7rem] tracking-[1px] uppercase font-medium mb-0.5">Email</div>
                <a href="mailto:tonyperrylawncare@gmail.com" className="text-cream/80 text-[0.85rem] hover:text-amber transition-colors break-all">
                  tonyperrylawncare@gmail.com
                </a>
              </li>
              <li>
                <div className="text-cream-dark/40 text-[0.7rem] tracking-[1px] uppercase font-medium mb-0.5">Hours</div>
                <span className="text-cream/80 text-[0.85rem]">Mon – Sat: 7AM – 6PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="reveal-hidden flex flex-col sm:flex-row items-center justify-between gap-3 pt-8">
          <p className="text-cream-dark/30 text-[0.78rem] font-light">
            &copy; {new Date().getFullYear()} Tony Perry. All rights reserved.
          </p>
          <p className="text-cream-dark/20 text-[0.72rem] font-light">
            Proudly serving the local community
          </p>
        </div>
      </div>
    </footer>
  );
}
