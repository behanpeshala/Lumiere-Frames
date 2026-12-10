"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  Camera,
  Sparkles,
  PhoneCall,
} from "lucide-react";

const links = [
  { name: "Home", href: "/#home" },
  { name: "Portfolio", href: "/#gallery" },
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Stories", href: "/#reviews" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#070707]/90 backdrop-blur-xl py-3.5 shadow-2xl shadow-black/80"
          : "border-b border-white/[0.04] bg-[#070707]/40 backdrop-blur-md py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between">

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-[#c5a572]/40 bg-[#c5a572]/10 transition-all duration-300 group-hover:border-[#c5a572] group-hover:scale-105">
            <Camera
              size={18}
              className="text-[#c5a572] transition-transform duration-500 group-hover:rotate-12"
            />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#c5a572] animate-ping opacity-75" />
          </div>

          <div className="flex flex-col">
            <span className="font-editorial text-xl sm:text-2xl tracking-[0.2em] text-white font-medium group-hover:text-[#eedec4] transition-colors">
              LUMIERE <span className="text-[#c5a572] italic font-normal">FRAMES</span>
            </span>
            <span className="text-[8.5px] uppercase tracking-[0.35em] text-gray-400 font-sans -mt-1">
              Visual Storytelling
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-[11px] tracking-[0.22em] uppercase text-gray-300 hover:text-[#eedec4] transition-colors duration-300 py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#c5a572] to-[#eedec4] group-hover:w-full transition-all duration-300 rounded-full" />
            </Link>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="hidden sm:flex items-center gap-4">
          <Link
            href="/#contact"
            className="relative group overflow-hidden inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#c5a572]/50 bg-gradient-to-r from-[#c5a572]/10 to-transparent hover:border-[#c5a572] text-[11px] tracking-[0.2em] uppercase font-medium text-white transition-all duration-300 hover:shadow-[0_0_20px_-3px_rgba(197,165,114,0.3)]"
          >
            <span className="relative z-10 flex items-center gap-2 text-[#eedec4] group-hover:text-black transition-colors">
              <Sparkles size={13} className="text-[#c5a572] group-hover:text-black transition-colors" />
              Book a Session
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-[#c5a572] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </Link>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full border border-white/10 text-white hover:text-[#c5a572] hover:border-[#c5a572]/40 transition-colors"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-[500px] border-t border-white/10 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#070707]/95 backdrop-blur-2xl px-6 py-8 flex flex-col gap-5">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-xs tracking-[0.25em] uppercase text-gray-300 hover:text-[#c5a572] transition-colors py-1 flex items-center justify-between border-b border-white/[0.04]"
              >
                <span>{link.name}</span>
                <span className="text-[10px] text-[#c5a572]">→</span>
              </Link>
            ))}
          </div>

          <div className="pt-3 flex flex-col gap-3">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#c5a572] text-black py-3.5 px-6 rounded-full text-xs tracking-[0.2em] uppercase font-medium hover:bg-white transition-colors"
            >
              <Sparkles size={14} />
              Book a Session
              <ArrowUpRight size={14} />
            </Link>

            <a
              href="https://wa.me/94702243374?text=Hi%20Lumiere%20Frames,%20I%20would%20like%20to%20inquire%20about%20a%20photography%20session."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-white/10 text-gray-300 py-3 px-6 rounded-full text-xs tracking-[0.2em] uppercase hover:border-[#c5a572] hover:text-[#c5a572] transition-colors"
            >
              <PhoneCall size={14} />
              Quick WhatsApp Chat
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
