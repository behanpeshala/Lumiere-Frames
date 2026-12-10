import Link from "next/link";
import { Camera, MessageCircle, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#060606] text-white pt-24 pb-12 px-6 sm:px-8 md:px-12 border-t border-white/[0.08] overflow-hidden">
      {/* LUXURY BACKGROUND WATERMARK */}
      <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 select-none pointer-events-none text-white/[0.015] font-editorial text-[14vw] tracking-widest whitespace-nowrap leading-none font-bold">
        LUMIERE FRAMES
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* TOP ROW */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">

          {/* BRAND COLUMN */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#c5a572]/50 bg-[#c5a572]/10 flex items-center justify-center text-[#c5a572]">
                <Camera size={18} />
              </div>
              <span className="font-editorial text-2xl tracking-[0.2em] font-medium">
                LUMIERE <span className="text-[#c5a572] italic font-normal">FRAMES</span>
              </span>
            </Link>

            <p className="mt-5 text-gray-400 text-sm max-w-sm font-light leading-relaxed">
              Bespoke photography and fine visual storytelling based in Sri Lanka.
              Dedicated to celebrating life&apos;s most meaningful, unrepeatable milestones.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-gray-400">
                Studio commissions open for 2026/2027
              </span>
            </div>
          </div>

          {/* NAVIGATION LINKS */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#c5a572] font-semibold mb-4">
                Explore
              </p>
              <ul className="space-y-3 text-xs tracking-[0.15em] text-gray-400 uppercase">
                <li>
                  <Link href="/#home" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#gallery" className="hover:text-white transition-colors">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-white transition-colors">
                    About Studio
                  </Link>
                </li>
                <li>
                  <Link href="/#services" className="hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/#reviews" className="hover:text-white transition-colors">
                    Stories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#c5a572] font-semibold mb-4">
                Specialties
              </p>
              <ul className="space-y-3 text-xs tracking-wider text-gray-400">
                <li className="hover:text-gray-200 transition-colors">Portraits & Headshots</li>
                <li className="hover:text-gray-200 transition-colors">Graduation Shoots</li>
                <li className="hover:text-gray-200 transition-colors">Bespoke Events</li>
                <li className="hover:text-gray-200 transition-colors">Editorial Color Grading</li>
              </ul>
            </div>
          </div>

          {/* SOCIAL & CONNECT */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#c5a572] font-semibold mb-4">
                Connect Directly
              </p>
              <p className="text-xs text-gray-400 leading-relaxed font-light mb-5">
                Have questions or need a custom package? Reach out through our direct social channels.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* WhatsApp */}
              <a
                href="https://wa.me/94702243374?text=Hi%20Lumiere%20Frames,%20I'd%20like%20to%20inquire%20about%20a%20photography%20shoot."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-300 hover:text-[#25D366] hover:border-[#25D366]/50 hover:bg-[#25D366]/10 transition-all"
              >
                <MessageCircle size={17} />
              </a>

              {/* Instagram SVG */}
              <a
                href="https://www.instagram.com/lumiereframes.lk/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-300 hover:text-[#c5a572] hover:border-[#c5a572]/50 hover:bg-[#c5a572]/10 transition-all"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* Facebook SVG */}
              <a
                href="https://www.facebook.com/lumiereframesphotography/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-300 hover:text-[#c5a572] hover:border-[#c5a572]/50 hover:bg-[#c5a572]/10 transition-all"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 font-light">
          <p>
            © {new Date().getFullYear()} LUMIERE FRAMES. All Rights Reserved. Crafted with passion in Sri Lanka.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-[#c5a572] transition-colors uppercase tracking-[0.2em] text-[10px]"
          >
            <span>Back To Top</span>
            <ArrowUp size={12} />
          </a>
        </div>

      </div>
    </footer>
  );
}
