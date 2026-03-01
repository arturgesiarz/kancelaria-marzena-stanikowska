"use client";

import { useState, useEffect } from "react";
import LogoBrand from "./ui/LogoBrand";
import { contact, navLinks } from "@/app/lib/siteConfig";
import { content } from "@/app/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);
      if (currentY > lastY && currentY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = currentY;
    };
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
          ? "bg-navy-900/95 backdrop-blur-sm shadow-lg"
          : "bg-navy-900"
      } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-24 flex items-center justify-between">
        {/* Logo */}
        <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 shrink-0"
        >
          <LogoBrand />
        </a>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleLinkClick(link.href)}
                className="text-gold-500 hover:text-gold-400 text-sm font-medium transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href={contact.phoneHref}
            className="text-gold-500 text-sm font-medium hover:text-gold-400 transition-colors"
          >
            {contact.phone}
          </a>
          <button
            onClick={() => handleLinkClick("#kontakt")}
            className="bg-gold-500 hover:bg-gold-400 text-navy-900 text-sm font-semibold px-5 py-2.5 rounded-md transition-colors duration-200 cursor-pointer"
          >
            {content.navbar.cta}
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
        } bg-navy-900 border-t border-white/10`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleLinkClick(link.href)}
                className="text-gold-500 hover:text-gold-400 text-sm font-medium transition-colors duration-200 cursor-pointer w-full text-left py-1"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-2 border-t border-white/10">
            <button
              onClick={() => handleLinkClick("#kontakt")}
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 text-sm font-semibold px-5 py-2.5 rounded-md transition-colors w-full cursor-pointer"
            >
              {content.navbar.cta}
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
