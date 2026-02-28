"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { label: "O kancelarii", href: "#o-kancelarii" },
  { label: "Zakres usług", href: "#zakres-uslug" },
  { label: "Dlaczego my?", href: "#dlaczego-my" },
  { label: "Opinie", href: "#opinie" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top =
        el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0d1a2a]/95 backdrop-blur-md shadow-lg"
          : "bg-[#0d1a2a]"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 flex-shrink-0"
        >
          <Image
            src="/logo-with-name.png"
            alt="Marzena Stanikowska Radca Prawny"
            width={180}
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
        </a>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleLinkClick(link.href)}
                className="text-[#d4c9b0] hover:text-[#c9a84c] text-sm font-medium transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="tel:+48000000000"
            className="text-[#d4c9b0] text-sm font-medium hover:text-[#c9a84c] transition-colors"
          >
            +48 000 000 000
          </a>
          <button
            onClick={() => handleLinkClick("#kontakt")}
            className="bg-[#c9a84c] hover:bg-[#d4b568] text-[#0d1a2a] text-sm font-semibold px-5 py-2.5 rounded-md transition-colors duration-200 cursor-pointer"
          >
            Skontaktuj się
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96" : "max-h-0"
        } bg-[#0d1a2a] border-t border-white/10`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleLinkClick(link.href)}
                className="text-[#d4c9b0] hover:text-[#c9a84c] text-sm font-medium transition-colors duration-200 cursor-pointer w-full text-left py-1"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-2 border-t border-white/10">
            <button
              onClick={() => handleLinkClick("#kontakt")}
              className="bg-[#c9a84c] hover:bg-[#d4b568] text-[#0d1a2a] text-sm font-semibold px-5 py-2.5 rounded-md transition-colors w-full cursor-pointer"
            >
              Skontaktuj się
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
