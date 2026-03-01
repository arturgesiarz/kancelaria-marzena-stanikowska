"use client";

import { useState, useRef, useEffect } from "react";

interface OptionSelectProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export default function OptionSelect({ options, value, onChange }: OptionSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between border border-[#ddd8cc] rounded-lg px-4 py-3 text-sm text-navy-900 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-colors cursor-pointer"
      >
        <span>{value}</span>
        <svg
          className={`w-4 h-4 text-[#a0a0a0] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <ul className="absolute z-20 mt-1 w-full bg-white border border-[#ddd8cc] rounded-lg shadow-lg overflow-hidden">
          {options.map((option) => {
            const selected = value === option;
            return (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => { onChange(option); setOpen(false); }}
                  className={`w-full text-left px-4 py-3 text-sm transition-colors cursor-pointer flex items-center justify-between ${
                    selected
                      ? "bg-gold-500/10 text-gold-500 font-semibold"
                      : "text-[#4a5568] hover:bg-cream-50 hover:text-navy-900"
                  }`}
                >
                  {option}
                  {selected && (
                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
