"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 100, suffix: "+", label: "Zakończonych Spraw i Wygranych Procesów" },
  { value: 10, suffix: "+", label: "Lat Doświadczenia" },
  { value: 100, suffix: "%", label: "Zaangażowania" },
  { value: 600, suffix: "+", label: "Porad Prawnych" },
];

function useCountUp(target: number, duration = 1800, started: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);

  return count;
}

function StatItem({
  value,
  suffix,
  label,
  started,
}: {
  value: number;
  suffix: string;
  label: string;
  started: boolean;
}) {
  const count = useCountUp(value, 1800, started);
  return (
    <div className="flex flex-col items-center lg:items-start gap-0.5 px-4 py-3 lg:px-5 lg:py-3">
      <span className="text-2xl lg:text-3xl font-bold text-navy-900">
        {count}
        <span className="text-gold-500">{suffix}</span>
      </span>
      <span className="text-[11px] lg:text-xs text-[#4a5568] font-medium text-center lg:text-left leading-snug max-w-[120px]">
        {label}
      </span>
    </div>
  );
}

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsStarted, setStatsStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative">
      {/* Hero image — StatsBar overlaps this area from below */}
      <div
        className="relative min-h-screen flex items-center justify-end"
        style={{
          backgroundImage: "url('/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-navy-900/85 via-navy-900/60 to-navy-900/30" />

        {/* Content — right-aligned, compact text */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-32 flex justify-end">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">
              Kancelaria Radcy Prawnego
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal text-white leading-tight tracking-tight mb-5">
              PROFESJONALIZM I ZAANGAŻOWANIE W KAŻDĄ SPRAWĘ
            </h1>
            <p className="text-[#c8c2b4] text-base lg:text-lg leading-relaxed mb-8">
              Zapewniamy kompleksową obsługę prawną z wieloletnim doświadczeniem.
              Każda sprawa traktowana jest indywidualnie z pełnym zaangażowaniem
              i najwyższą starannością.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.querySelector("#o-kancelarii");
                  if (el) {
                    const top =
                      el.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
                className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-6 py-3 rounded-md transition-colors duration-200 cursor-pointer text-sm"
              >
                Więcej informacji
              </button>
              <a
                href="tel:+48000000000"
                className="border border-white/40 hover:border-gold-500 text-white hover:text-gold-500 font-semibold px-6 py-3 rounded-md transition-colors duration-200 text-sm"
              >
                +48 000 000 000
              </a>
            </div>
          </div>
        </div>

        {/* StatsBar — overlaps bottom edge of hero, centered, reduced width */}
        <div className="absolute bottom-0 left-0 right-0 z-20 flex justify-center px-4 sm:px-6">
          <div
            ref={statsRef}
            className="w-full max-w-4xl bg-(--color-cream-50) rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)] border border-b-0 border-[#e8e4d9]"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#e8e4d9]">
              {stats.map((stat) => (
                <StatItem key={stat.label} {...stat} started={statsStarted} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
