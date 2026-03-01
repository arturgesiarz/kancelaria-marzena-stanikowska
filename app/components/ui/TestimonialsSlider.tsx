"use client";

import { useState, useCallback, useEffect } from "react";
import { content } from "@/app/lib/content";
import { useBreakpoint } from "@/app/lib/hooks/useBreakpoint";
import StarRating from "./StarRating";

const { testimonials: t } = content;

const CHAR_LIMIT = 160;

// gap-6 = 24px — must match the flex gap below
const GAP = 24;

const VISIBLE_BY_BREAKPOINT = { sm: 1, md: 2, lg: 3 } as const;

type TestimonialItem = (typeof t.items)[number];

function TestimonialCard({ item }: { item: TestimonialItem }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = item.text.length > CHAR_LIMIT;
  const displayText = isLong && !expanded ? item.text.slice(0, CHAR_LIMIT) + "…" : item.text;

  const AuthorRow = (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0">
        <span className="text-gold-500 font-bold text-sm">{item.name.charAt(0)}</span>
      </div>
      <div>
        <p className="text-white font-semibold text-sm">{item.name}</p>
        <p className="text-[#8ca3bc] text-xs">{t.clientLabel}</p>
      </div>
      {item.source && (
        <svg className="w-3.5 h-3.5 text-[#8ca3bc] ml-auto shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      )}
    </div>
  );

  return (
    <div className="shrink-0 w-full md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] bg-navy-800 border border-white/10 rounded-xl p-7 flex flex-col gap-4">
      <StarRating rating={item.rating} />

      <div className="flex-1">
        <p className="text-[#c0ccd8] text-sm leading-relaxed">
          {displayText}
        </p>
        {isLong && (
          <button
            onClick={() => setExpanded((e) => !e)}
            className="mt-2 text-gold-500 text-xs font-semibold hover:text-gold-400 transition-colors cursor-pointer"
          >
            {expanded ? t.showLess : t.showMore}
          </button>
        )}
      </div>

      <div className="pt-3 border-t border-white/10">
        {item.source ? (
          <a
            href={item.source}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            {AuthorRow}
          </a>
        ) : (
          AuthorRow
        )}
      </div>
    </div>
  );
}

interface TestimonialsSliderProps {
  infinite?: boolean;
}

export default function TestimonialsSlider({ infinite = false }: TestimonialsSliderProps) {
  const breakpoint = useBreakpoint();
  const visibleCount = VISIBLE_BY_BREAKPOINT[breakpoint];
  const maxStart = Math.max(0, t.items.length - visibleCount);

  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setActive(0), 0);
    return () => clearTimeout(t);
  }, [visibleCount]);

  const prev = useCallback(() => {
    setActive((a) => (infinite && a === 0 ? maxStart : Math.max(0, a - 1)));
  }, [infinite, maxStart]);

  const next = useCallback(() => {
    setActive((a) => (infinite && a === maxStart ? 0 : Math.min(maxStart, a + 1)));
  }, [infinite, maxStart]);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a >= maxStart ? 0 : a + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [maxStart]);

  return (
    <div>
      {/* Track */}
      <div className="overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(calc(-${active} * (100% + ${GAP}px) / ${visibleCount}))`,
          }}
        >
          {t.items.map((item, i) => (
            <TestimonialCard key={i} item={item} />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-10 flex items-center justify-between">
        <div className="flex gap-2">
          {Array.from({ length: maxStart + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Opinia ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === active ? "w-6 bg-gold-500" : "w-2 bg-white/25 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={prev}
            disabled={!infinite && active === 0}
            aria-label="Poprzednia opinia"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-gold-500 hover:text-gold-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            disabled={!infinite && active === maxStart}
            aria-label="Następna opinia"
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
