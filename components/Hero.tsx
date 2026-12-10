import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Award,
  Users,
  Camera,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#070707] text-white pt-24 pb-16"
    >
      {/* BACKGROUND IMAGE WITH CINEMATIC LIGHTING */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2500&q=90')",
        }}
      />

      {/* LUXURY GRADIENT OVERLAYS */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/75 to-[#070707]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-black/50" />

      {/* AMBIENT GOLD GLOW RADIANT */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c5a572]/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />

      {/* DECORATIVE LENS APERTURE GRAPHIC */}
      <div className="absolute right-[5%] top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none opacity-40">
        <div className="relative w-[480px] h-[480px] rounded-full border border-white/[0.08] flex items-center justify-center animate-float-slow">
          <div className="w-[380px] h-[380px] rounded-full border border-[#c5a572]/20 flex items-center justify-center">
            <div className="w-[280px] h-[280px] rounded-full border border-dashed border-[#c5a572]/30 flex items-center justify-center">
              <Camera
                size={84}
                strokeWidth={0.7}
                className="text-[#c5a572]/40"
              />
            </div>
          </div>
          <span className="absolute top-8 right-16 text-[9px] tracking-[0.3em] text-[#c5a572]/60 uppercase">
            50mm · f/1.4 Art
          </span>
          <span className="absolute bottom-12 left-12 text-[9px] tracking-[0.3em] text-gray-500 uppercase">
            Colombo, Sri Lanka
          </span>
        </div>
      </div>

      {/* MAIN HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 md:px-12 flex flex-col justify-center min-h-[calc(100svh-160px)]">
        <div className="max-w-3xl">

          {/* STATUS PILL */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#c5a572]/40 bg-[#c5a572]/10 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-[#c5a572] animate-pulse" />
            <p className="text-[#eedec4] text-[10px] md:text-xs tracking-[0.28em] uppercase font-medium">
              Available For Bookings · 2026 / 2027
            </p>
          </div>

          {/* MAIN EDITORIAL HEADLINE */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-light leading-[1.05] tracking-tight">
            Where light
            <br />
            meets{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#fff4e0] via-[#eedec4] to-[#c5a572]">
              emotion.
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mt-7 font-light">
            Capturing authentic portraits, milestone graduations, and signature events
            with an editorial eye for genuine emotion, natural light, and cinematic elegance.
          </p>

          {/* CTAS */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/#gallery"
              className="relative group overflow-hidden inline-flex items-center gap-3 bg-[#c5a572] text-[#070707] px-8 py-4 rounded-full text-xs tracking-[0.2em] font-medium hover:bg-white transition-all duration-300 shadow-[0_4px_24px_-4px_rgba(197,165,114,0.4)]"
            >
              <span>EXPLORE PORTFOLIO</span>
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-[#c5a572] text-xs tracking-[0.2em] font-medium text-white hover:text-[#eedec4] transition-all duration-300 backdrop-blur-sm bg-white/[0.03]"
            >
              <Sparkles size={14} className="text-[#c5a572]" />
              <span>RESERVE DATE</span>
            </Link>
          </div>

          {/* TRUST HIGHLIGHTS */}
          <div className="mt-14 pt-8 border-t border-white/[0.1] grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-[#eedec4] font-medium">500+</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1">Sessions Shot</p>
            </div>
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-[#eedec4] font-medium">100%</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1">Client Delight</p>
            </div>
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-[#eedec4] font-medium">8+ Yrs</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1">Experience</p>
            </div>
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-[#eedec4] font-medium">Colombo</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1">& Island-wide</p>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM SCROLL INDICATOR */}
      <div className="absolute bottom-6 left-0 w-full px-6 md:px-12 z-10 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-gray-400 text-[10px] tracking-[0.25em]">
          <span className="uppercase">FINE ART & EDITORIAL VISUAL STORYTELLING</span>

          <Link
            href="/#gallery"
            className="flex items-center gap-2 text-gray-300 hover:text-[#c5a572] transition-colors"
          >
            <span>SCROLL TO DISCOVER</span>
            <ArrowDown size={14} className="animate-bounce text-[#c5a572]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
