"use client";

import { useState, useCallback, useEffect, ReactNode } from "react";

interface SliderProps {
  children: ReactNode[];
  visibleCount?: number;
  autoAdvanceMs?: number;
  slideClassName?: string;
  dotAriaLabel?: (index: number) => string;
}

export default function Slider({
  children,
  visibleCount = 3,
  autoAdvanceMs = 5000,
  slideClassName = "shrink-0 w-full md:w-[calc((100%-32px)/2)] lg:w-[calc((100%-64px)/3)]",
  dotAriaLabel = (i) => `Slajd ${i + 1}`,
}: SliderProps) {
  const [active, setActive] = useState(0);
  const maxStart = Math.max(0, children.length - visibleCount);

  const prev = useCallback(() => {
    setActive((a) => Math.max(0, a - 1));
  }, []);

  const next = useCallback(() => {
    setActive((a) => Math.min(maxStart, a + 1));
  }, [maxStart]);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a >= maxStart ? 0 : a + 1));
    }, autoAdvanceMs);
    return () => clearInterval(id);
  }, [maxStart, autoAdvanceMs]);

  return (
    <div>
      {/* Track */}
      <div className="overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(calc(-${active} * (100% / ${visibleCount} + 8px)))`,
          }}
        >
          {children.map((child, i) => (
            <div key={i} className={slideClassName}>
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-10 flex items-center justify-between">
        {/* Dots */}
        <div className="flex gap-2">
          {Array.from({ length: maxStart + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={dotAriaLabel(i)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === active
                  ? "w-6 bg-gold-500"
                  : "w-2 bg-white/25 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="flex gap-3">
          <button
            onClick={prev}
            disabled={active === 0}
            aria-label="Poprzedni"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-gold-500 hover:text-gold-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            disabled={active === maxStart}
            aria-label="Następny"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-gold-500 hover:text-gold-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
