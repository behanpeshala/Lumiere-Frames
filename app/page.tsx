import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExperienceStrip from "@/components/ExperienceStrip";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import {
  MessageCircle,
  Sparkles,
  Camera,
  Check,
  ArrowUpRight,
  ShieldCheck,
  Award,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070707] text-[#f5f5f5] overflow-x-hidden selection:bg-[#c5a572] selection:text-[#070707]">
      <Navbar />

      <Hero />

      <ExperienceStrip />

      <Gallery />

      {/* ABOUT SECTION - EDITORIAL MAGAZINE STYLE */}
      <section
        id="about"
        className="relative overflow-hidden bg-[#0a0a0a] px-6 sm:px-8 md:px-16 lg:px-24 py-28 md:py-36 border-t border-white/[0.06]"
      >
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#c5a572]/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="mx-auto max-w-7xl relative z-10 grid items-center gap-16 lg:grid-cols-12">

          {/* EDITORIAL IMAGE COMPOSITION */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* BACK DECORATIVE FRAME */}
              <div className="absolute -inset-4 rounded-3xl border border-[#c5a572]/30 -rotate-2 pointer-events-none" />

              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#141414] group">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85"
                  alt="Lumiere Frames Editorial Artistry"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* OVERLAY BADGE */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl backdrop-blur-md bg-black/60 border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-[#c5a572] font-medium">
                      THE ARTIST&apos;S LENS
                    </p>
                    <p className="text-sm text-white font-light">
                      Natural Light & Emotional Depth
                    </p>
                  </div>
                  <Award size={22} className="text-[#c5a572]" />
                </div>
              </div>

              {/* FLOATING EXPERIENCE BADGE */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-gradient-to-br from-[#eedec4] via-[#c5a572] to-[#b38947] text-black px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3">
                <span className="font-editorial text-3xl font-medium leading-none">8+</span>
                <div className="text-[9px] uppercase tracking-[0.2em] font-semibold leading-tight">
                  Years of<br />Excellence
                </div>
              </div>
            </div>
          </div>

          {/* ABOUT EDITORIAL COPY */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#c5a572]/30 bg-[#c5a572]/5 mb-6">
              <Sparkles size={12} className="text-[#c5a572]" />
              <span className="text-[#eedec4] text-[10px] sm:text-xs tracking-[0.35em] uppercase font-medium">
                About The Craft
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-light leading-[1.1] text-white">
              More than a photo.
              <br />
              <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#fff4e0] via-[#eedec4] to-[#c5a572]">
                A preserved memory.
              </span>
            </h2>

            <p className="mt-8 text-sm sm:text-base leading-relaxed text-gray-300 font-light">
              At <strong className="text-white font-medium">LUMIERE FRAMES</strong>, we believe every individual, milestone,
              and glance possesses a singular story. Our mission is to capture not merely how a moment looks,
              but how it truly feels — immortalized in timeless warmth, organic light, and cinema-grade color.
            </p>

            <blockquote className="my-8 pl-5 border-l-2 border-[#c5a572] italic font-editorial text-lg sm:text-xl text-gray-200">
              &ldquo;Photography is the only language that can be understood anywhere in the world — speaking directly to the soul without uttering a word.&rdquo;
            </blockquote>

            {/* THREE PILLARS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <span className="text-[#c5a572] text-xs font-semibold">01. Direction</span>
                <h4 className="text-white text-sm font-medium mt-1">Effortless Posing</h4>
                <p className="text-[11px] text-gray-400 mt-1 font-light">
                  Guided cues that make you feel confident, relaxed and authentic.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <span className="text-[#c5a572] text-xs font-semibold">02. Atmosphere</span>
                <h4 className="text-white text-sm font-medium mt-1">Light Mastery</h4>
                <p className="text-[11px] text-gray-400 mt-1 font-light">
                  Harnessing natural golden hours and rich ambient indoor tones.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <span className="text-[#c5a572] text-xs font-semibold">03. Curation</span>
                <h4 className="text-white text-sm font-medium mt-1">Fine Art Editing</h4>
                <p className="text-[11px] text-gray-400 mt-1 font-light">
                  Handcrafted retouching preserving skin tones and micro details.
                </p>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#c5a572] text-black text-xs tracking-[0.2em] font-medium hover:bg-white transition-all shadow-[0_4px_20px_-3px_rgba(197,165,114,0.3)]"
              >
                <span>LET&apos;S WORK TOGETHER</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="relative overflow-hidden bg-[#070707] px-6 sm:px-8 md:px-16 lg:px-24 py-28 md:py-36 border-t border-white/[0.06]"
      >
        <div className="mx-auto max-w-7xl relative z-10">

          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#c5a572]/30 bg-[#c5a572]/5 mb-5">
                <Sparkles size={12} className="text-[#c5a572]" />
                <span className="text-[#eedec4] text-[10px] sm:text-xs tracking-[0.35em] uppercase font-medium">
                  What We Offer
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-tight">
                Photography <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#fff4e0] via-[#eedec4] to-[#c5a572]">Experiences</span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-gray-400 font-light leading-relaxed">
              Bespoke collections tailored for portraits, academic milestones,
              and signature events across Sri Lanka.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Portrait Photography",
                tagline: "INDIVIDUAL • BRANDING • CREATIVE",
                description:
                  "Expressive, natural portraits capturing personal charisma, confidence, and quiet elegance with cinematic depth.",
                highlights: [
                  "1 to 2 Hour Studio or Outdoor Shoot",
                  "25+ Curated & Retouched High-Res Images",
                  "Wardrobe & Moodboard Assistance",
                  "Private Online Gallery Delivery",
                ],
              },
              {
                number: "02",
                title: "Graduation Photography",
                tagline: "ACADEMIC MILESTONES • CELEBRATION",
                description:
                  "Celebrate your graduation pride with prestigious portraits in cap and gown alongside family, friends, and university landmarks.",
                highlights: [
                  "Individual Convocation Portraits",
                  "Family & Group Commemorative Frames",
                  "Fast Digital Turnaround Time",
                  "Print-Ready High Definition Files",
                ],
              },
              {
                number: "03",
                title: "Event Photography",
                tagline: "CELEBRATIONS • GATHERINGS • STORIES",
                description:
                  "Unobtrusive, documentary coverage of special celebrations, anniversaries, and gatherings where candid emotions reign supreme.",
                highlights: [
                  "Comprehensive Timeline Coverage",
                  "Atmospheric & Candid Moments Captured",
                  "Full Color-Corrected Collection",
                  "Highlight Preview within 48 Hours",
                ],
              },
            ].map((service) => (
              <div
                key={service.number}
                className="group relative rounded-3xl border border-white/[0.08] bg-[#0c0c0c] p-8 sm:p-10 transition-all duration-500 hover:-translate-y-2 hover:border-[#c5a572]/50 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] flex flex-col justify-between"
              >
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-editorial text-2xl font-medium text-[#c5a572]">
                      / {service.number}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-medium">
                      BESPOKE SESSION
                    </span>
                  </div>

                  <h3 className="text-2xl font-light text-white group-hover:text-[#eedec4] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-1 text-[10px] tracking-[0.2em] text-[#c5a572] uppercase font-medium">
                    {service.tagline}
                  </p>

                  <p className="mt-5 text-sm text-gray-400 font-light leading-relaxed">
                    {service.description}
                  </p>

                  {/* HIGHLIGHTS */}
                  <div className="mt-8 pt-6 border-t border-white/[0.06] space-y-2.5">
                    {service.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-gray-300 font-light">
                        <Check size={14} className="text-[#c5a572] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 pt-6">
                  <Link
                    href="/#contact"
                    className="inline-flex w-full items-center justify-center gap-2 py-3.5 rounded-full border border-[#c5a572]/40 text-xs tracking-[0.2em] uppercase font-medium text-white hover:bg-[#c5a572] hover:text-black hover:border-[#c5a572] transition-all"
                  >
                    <span>Reserve Package</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CLIENT REVIEWS */}
      <Testimonials />

      {/* BOOKING INQUIRY FORM */}
      <ContactForm />

      {/* FLOATING LUXURY WHATSAPP BUTTON */}
      <a
        href="https://wa.me/94702243374?text=Hi%20Lumiere%20Frames,%20I%20would%20like%20to%20inquire%20about%20your%20photography%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Lumiere Frames on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] group"
      >
        <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-white text-[8px] text-green-700 font-bold items-center justify-center">
            ✓
          </span>
        </span>
      </a>

      <Footer />
    </main>
  );
}
