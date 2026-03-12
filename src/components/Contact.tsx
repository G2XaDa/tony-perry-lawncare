"use client";

import { useState, type FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const serviceOptions = [
  "Lawn Care & Landscaping",
  "Snow Removal",
  "Roofing",
  "Decks & Fences",
  "Flooring",
  "Bathroom Remodel",
  "Tile Work",
  "Drywall & Framing",
  "Painting",
  "Siding",
  "Tree Removal",
  "Property Clean Up",
  "Other",
];

export default function Contact() {
  const ref = useScrollReveal<HTMLElement>();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section ref={ref} id="contact" className="relative py-24 md:py-32 px-6 bg-green-deep grain overflow-hidden">
      <div className="relative z-10 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          {/* Left - Info */}
          <div>
            <div className="reveal-hidden flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-amber" />
              <span className="text-amber text-[0.7rem] tracking-[3px] uppercase font-semibold">
                Contact
              </span>
            </div>

            <h2 className="reveal-hidden reveal-delay-1 font-[family-name:var(--font-dm-serif)] text-cream text-[clamp(2.2rem,4.5vw,3.2rem)] leading-[1.12] mb-6">
              Ready to Start<br />Your <em className="text-amber">Project?</em>
            </h2>

            <p className="reveal-hidden reveal-delay-2 text-cream-dark/70 text-[1rem] font-light leading-[1.8] max-w-[420px] mb-10">
              Reach out for a free estimate. Whether it&rsquo;s a quick question or a big project,
              I&rsquo;m happy to talk it through.
            </p>

            {/* Contact details */}
            <div className="reveal-hidden reveal-delay-3 space-y-6">
              <a href="tel:5022623093" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-lg bg-cream/10 flex items-center justify-center group-hover:bg-amber/20 transition-colors duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-amber">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-cream-dark/50 text-[0.7rem] tracking-[1.5px] uppercase font-medium">Phone</div>
                  <div className="text-cream text-[1.1rem] font-[family-name:var(--font-dm-serif)] group-hover:text-amber transition-colors">(502) 262-3093</div>
                </div>
              </a>

              <a href="mailto:tonyperrylawncare@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-lg bg-cream/10 flex items-center justify-center group-hover:bg-amber/20 transition-colors duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-amber">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M22 4l-10 8L2 4"/>
                  </svg>
                </div>
                <div>
                  <div className="text-cream-dark/50 text-[0.7rem] tracking-[1.5px] uppercase font-medium">Email</div>
                  <div className="text-cream text-[1.05rem] font-[family-name:var(--font-dm-serif)] group-hover:text-amber transition-colors break-all">tonyperrylawncare@gmail.com</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right - Form */}
          <div className="reveal-hidden reveal-delay-3 anim-slide-left">
            <form onSubmit={handleSubmit} className="bg-charcoal-light/60 backdrop-blur-sm rounded-lg p-8 md:p-10 space-y-5 border border-cream/5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-cream-dark/60 text-[0.72rem] tracking-[1.5px] uppercase font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full bg-cream/5 border border-cream/10 rounded-md px-4 py-3 text-cream text-[0.9rem] font-light placeholder:text-cream/25 transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-cream-dark/60 text-[0.72rem] tracking-[1.5px] uppercase font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="Your phone number"
                    className="w-full bg-cream/5 border border-cream/10 rounded-md px-4 py-3 text-cream text-[0.9rem] font-light placeholder:text-cream/25 transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-cream-dark/60 text-[0.72rem] tracking-[1.5px] uppercase font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="w-full bg-cream/5 border border-cream/10 rounded-md px-4 py-3 text-cream text-[0.9rem] font-light placeholder:text-cream/25 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-cream-dark/60 text-[0.72rem] tracking-[1.5px] uppercase font-medium mb-2">
                  Service Needed
                </label>
                <select
                  className="w-full bg-cream/5 border border-cream/10 rounded-md px-4 py-3 text-cream text-[0.9rem] font-light transition-all duration-300 appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="text-charcoal">Select a service...</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} className="text-charcoal">{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-cream-dark/60 text-[0.72rem] tracking-[1.5px] uppercase font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full bg-cream/5 border border-cream/10 rounded-md px-4 py-3 text-cream text-[0.9rem] font-light placeholder:text-cream/25 transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber text-green-deep py-4 text-[0.82rem] font-semibold tracking-[1.5px] uppercase
                  hover:bg-amber-light hover:shadow-[0_8px_30px_rgba(200,148,62,0.2)] transition-all duration-400 rounded-md"
              >
                {submitted ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
