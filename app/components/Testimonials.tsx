"use client";

import { useState, useCallback, useEffect } from "react";

const testimonials = [
  {
    name: "Michał Kowalski",
    rating: 5,
    text: "Pani Marzena prowadziła moją sprawę z ogromnym profesjonalizmem i zaangażowaniem. Dzięki jej wiedzy i determinacji uzyskałem korzystne rozstrzygnięcie. Polecam każdemu, kto szuka rzetelnego radcy prawnego.",
  },
  {
    name: "Anna Wiśniewska",
    rating: 5,
    text: "Skorzystałam z usług kancelarii w sprawie rodzinnej. Byłam pod ogromnym wrażeniem podejścia i empatii. Pani Marzena wyjaśniła mi wszystkie aspekty prawne w sposób jasny i zrozumiały. Dziękuję za wsparcie w trudnym czasie.",
  },
  {
    name: "Tomasz Nowak",
    rating: 5,
    text: "Bardzo sprawna obsługa, terminowość i skuteczność – to cechy tej kancelarii. Moja sprawa gospodarcza zakończyła się sukcesem. Zdecydowanie polecam współpracę z Panią Marzeną.",
  },
  {
    name: "Katarzyna Lewandowska",
    rating: 4,
    text: "Profesjonalne podejście, stały kontakt i pełne zaangażowanie w sprawę. Byłam informowana o każdym kroku postępowania. Kancelaria godna zaufania – serdecznie polecam.",
  },
  {
    name: "Piotr Zając",
    rating: 5,
    text: "Dzięki pomocy Pani Marzeny wygrałem sprawę, w której nie miałem nadziei na sukces. Kompetencja, rzetelność i ludzkie podejście – tego można się spodziewać współpracując z tą kancelarią.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-[#c9a84c]" : "text-[#d1c9b4]"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const VISIBLE = 3;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const total = testimonials.length;
  const maxStart = total - VISIBLE;

  const prev = useCallback(() => {
    setActive((a) => Math.max(0, a - 1));
  }, []);

  const next = useCallback(() => {
    setActive((a) => Math.min(maxStart, a + 1));
  }, [maxStart]);

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a >= maxStart ? 0 : a + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [maxStart]);

  return (
    <section id="opinie" className="py-24 bg-[#0d1a2a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
            Co mówią Klienci
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
            Profesjonalizm i zaangażowanie<br className="hidden md:block" /> w każdą sprawę.
          </h2>
          <p className="text-[#8ca3bc] max-w-xl mx-auto leading-relaxed">
            Wierzymy, że najlepszym świadectwem naszej pracy są opinie Klientów,
            którzy powierzyli nam swoje sprawy i są z nas zadowoleni.
          </p>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(-${active} * (100% / ${VISIBLE} + 8px)))`,
            }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-full md:w-[calc((100%-32px)/2)] lg:w-[calc((100%-64px)/3)] bg-[#132238] border border-white/10 rounded-xl p-7 flex flex-col gap-4"
              >
                <StarRating rating={t.rating} />
                <p className="text-[#c0ccd8] text-sm leading-relaxed flex-1">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-[#c9a84c]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#c9a84c] font-bold text-sm">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-[#8ca3bc] text-xs">Klient kancelarii</p>
                  </div>
                </div>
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
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === active
                    ? "w-6 bg-[#c9a84c]"
                    : "w-2 bg-white/25 hover:bg-white/40"
                }`}
                aria-label={`Opinia ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex gap-3">
            <button
              onClick={prev}
              disabled={active === 0}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#c9a84c] hover:text-[#c9a84c] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              disabled={active === maxStart}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#c9a84c] hover:text-[#c9a84c] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
