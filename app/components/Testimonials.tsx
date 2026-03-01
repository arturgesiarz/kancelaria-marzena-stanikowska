"use client";

import { content } from "@/app/lib/content";
import Slider from "./ui/Slider";
import StarRating from "./ui/StarRating";

const { testimonials: t } = content;

export default function Testimonials() {
  return (
    <section id="opinie" className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">
            {t.tagline}
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
            {t.heading}
          </h2>
          <p className="text-[#8ca3bc] max-w-xl mx-auto leading-relaxed">
            {t.description}
          </p>
        </div>

        <Slider dotAriaLabel={(i) => `Opinia ${i + 1}`}>
          {t.items.map((item, i) => (
            <div
              key={i}
              className="bg-navy-800 border border-white/10 rounded-xl p-7 flex flex-col gap-4 h-full"
            >
              <StarRating rating={item.rating} />
              <p className="text-[#c0ccd8] text-sm leading-relaxed flex-1">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0">
                  <span className="text-gold-500 font-bold text-sm">
                    {item.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{item.name}</p>
                  <p className="text-[#8ca3bc] text-xs">{t.clientLabel}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
