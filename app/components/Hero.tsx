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
    <div className="flex flex-col items-center lg:items-start gap-1 px-6 py-4">
      <span className="text-3xl lg:text-4xl font-bold text-[#0d1a2a]">
        {count}
        <span className="text-[#c9a84c]">{suffix}</span>
      </span>
      <span className="text-xs lg:text-sm text-[#4a5568] font-medium text-center lg:text-left leading-snug max-w-[140px]">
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
      {/* Hero image */}
      <div
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage: "url('/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1a2a]/85 via-[#0d1a2a]/60 to-[#0d1a2a]/30" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-48">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-4">
              Kancelaria Radcy Prawnego
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              PROFESJONALIZM I ZAANGAŻOWANIE W KAŻDĄ SPRAWĘ
            </h1>
            <p className="text-[#c8c2b4] text-base lg:text-lg leading-relaxed mb-10 max-w-lg">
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
                className="bg-[#c9a84c] hover:bg-[#d4b568] text-[#0d1a2a] font-semibold px-7 py-3.5 rounded-md transition-colors duration-200 cursor-pointer text-sm"
              >
                Więcej informacji
              </button>
              <a
                href="tel:+48000000000"
                className="border border-white/40 hover:border-[#c9a84c] text-white hover:text-[#c9a84c] font-semibold px-7 py-3.5 rounded-md transition-colors duration-200 text-sm"
              >
                +48 000 000 000
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        ref={statsRef}
        className="bg-white shadow-xl border-t-4 border-[#c9a84c]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#e8e4d9]">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} started={statsStarted} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
