"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/50 shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="font-playfair text-xl font-bold tracking-wide text-gold"
        >
          Sornalakshmi
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-zinc-400 hover:text-gold transition-colors duration-300 text-xs tracking-[0.25em] uppercase font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-gold text-gold px-5 py-2 text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-zinc-950 transition-all duration-300 font-semibold"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden text-zinc-400 hover:text-gold transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-zinc-950/98 backdrop-blur-md border-t border-zinc-800/50 px-6 pb-8 pt-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex py-4 text-zinc-400 hover:text-gold transition-colors text-xs tracking-[0.25em] uppercase border-b border-zinc-800/60 last:border-none"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex justify-center border border-gold text-gold py-3 text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-zinc-950 transition-all duration-300 font-semibold"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
