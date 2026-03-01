"use client";

import { content } from "@/app/lib/content";
import { useRevealOnScroll } from "@/app/lib/hooks/useRevealOnScroll";

const { services } = content;

const serviceIcons = [
  <path key="karne" strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />,
  <path key="cywilne" strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />,
  <path key="rodzinne" strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />,
  <path key="gospodarcze" strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
];

export default function Services() {
  const { ref: gridRef, visible } = useRevealOnScroll();

  return (
    <section id="zakres-uslug" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">
            {services.tagline}
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-navy-900 mb-4">
            {services.heading}
          </h2>
          <p className="text-[#4a5568] max-w-xl mx-auto leading-relaxed">
            {services.description}
          </p>
        </div>

        {/* Service cards */}
        <div ref={gridRef} className="grid md:grid-cols-2 gap-8">
          {services.items.map((service, i) => (
            <div
              key={service.title}
              style={{ transitionDelay: visible ? `${i * 150}ms` : "0ms" }}
              className={`group flex gap-6 bg-cream-50 rounded-xl p-6 border border-[#e8e4d9] hover:border-gold-500/40 hover:shadow-md transition-all duration-500 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {/* Icon */}
              <div className="shrink-0 w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  {serviceIcons[i]}
                </svg>
              </div>
              {/* Text */}
              <div className="flex flex-col justify-center">
                <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-gold-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[#4a5568] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
