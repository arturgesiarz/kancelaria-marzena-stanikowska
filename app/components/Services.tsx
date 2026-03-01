"use client";

import Image from "next/image";
import { content } from "@/app/lib/content";
import { useRevealOnScroll } from "@/app/lib/hooks/useRevealOnScroll";

const { services } = content;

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
              {/* Image */}
              <div className="shrink-0 w-28 h-28 rounded-lg overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={112}
                  height={112}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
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
