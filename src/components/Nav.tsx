"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "nav-scrolled py-3" : "py-5"
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 lg:px-10">
        <a href="#" className="font-[family-name:var(--font-dm-serif)] text-cream text-xl tracking-wide z-50 relative">
          Tony Perry
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-cream/80 text-[0.78rem] font-medium tracking-[2px] uppercase relative pb-1
                hover:text-cream transition-colors duration-300
                after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px]
                after:bg-amber after:transition-[width] after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:5022623093"
            className="ml-2 bg-amber text-green-deep px-5 py-2 rounded-sm text-[0.75rem] font-semibold tracking-[1.5px] uppercase
              hover:bg-amber-light transition-colors duration-300"
          >
            (502) 262-3093
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden z-50 relative p-2"
          aria-label="Menu"
        >
          <div className="w-6 flex flex-col gap-[5px]">
            <span className={`block h-[2px] bg-cream transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-[2px] bg-cream transition-all duration-300 ${open ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block h-[2px] bg-cream transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </div>
        </button>

        {/* Mobile overlay */}
        <div className={`fixed inset-0 bg-black/60 transition-opacity duration-300 md:hidden ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`} onClick={() => setOpen(false)} />

        {/* Mobile drawer */}
        <div className={`fixed top-0 right-0 h-dvh w-72 bg-green-deep flex flex-col pt-24 px-8 gap-1 transition-transform duration-400 md:hidden ${open ? "translate-x-0" : "translate-x-full"}`}>
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-cream text-lg font-light tracking-wide py-3 border-b border-cream/10 transition-colors hover:text-amber"
              style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:5022623093"
            className="mt-6 bg-amber text-green-deep text-center py-3.5 rounded-sm text-sm font-semibold tracking-[1.5px] uppercase"
          >
            (502) 262-3093
          </a>
        </div>
      </div>
    </nav>
  );
}
