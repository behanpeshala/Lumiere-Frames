import { Star, Quote, Sparkles } from "lucide-react";

const reviews = [
  {
    quote:
      "Lumiere Frames made our graduation day truly unforgettable. The composure, attention to lighting, and natural guidance during the shoot created frames that my family will cherish for life.",
    author: "Shenali Senaratne",
    role: "Graduation Portrait Milestone",
    university: "University of Colombo",
    rating: 5,
  },
  {
    quote:
      "Working with Lumiere was effortless. I usually feel nervous in front of the lens, but their direction made every portrait feel natural, commanding, and exceptionally polished for my portfolio.",
    author: "Dinuka Perera",
    role: "Executive & Personal Branding",
    university: "Creative Director",
    rating: 5,
  },
  {
    quote:
      "Every candid moment of our family gathering was captured with pure poetry. The tones, the gold warm hues, and the sheer quality of the high-res gallery surpassed all our expectations.",
    author: "Kavindi & Rahul",
    role: "Intimate Event Celebration",
    university: "Colombo, Sri Lanka",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="relative bg-[#090909] py-28 md:py-36 px-5 sm:px-8 md:px-12 overflow-hidden border-t border-white/[0.06]">
      {/* AMBIENT GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c5a572]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* SECTION HEADER */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#c5a572]/30 bg-[#c5a572]/5 mb-5">
            <Sparkles size={12} className="text-[#c5a572]" />
            <span className="text-[#eedec4] text-[10px] sm:text-xs tracking-[0.35em] uppercase font-medium">
              Client Stories & Love
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white">
            Words From The <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#fff4e0] via-[#eedec4] to-[#c5a572]">Heart</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto mt-4 text-sm sm:text-base font-light">
            Genuine experiences from clients who entrusted their most treasured milestones to our lens.
          </p>
        </div>

        {/* TESTIMONIALS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <div
              key={index}
              className="relative rounded-3xl border border-white/[0.08] bg-[#0d0d0d] p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 hover:border-[#c5a572]/40 hover:-translate-y-2 hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8)] group"
            >
              {/* TOP QUOTE ICON & STARS */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-[#c5a572] text-[#c5a572]"
                      />
                    ))}
                  </div>
                  <Quote size={28} className="text-[#c5a572]/20 group-hover:text-[#c5a572]/40 transition-colors" />
                </div>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light italic font-editorial">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              {/* AUTHOR */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center justify-between">
                <div>
                  <h4 className="text-white text-base font-medium tracking-wide">
                    {rev.author}
                  </h4>
                  <p className="text-xs text-[#c5a572] mt-0.5 tracking-wider">
                    {rev.role}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5 font-light">
                    {rev.university}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full border border-[#c5a572]/30 flex items-center justify-center text-[10px] text-[#eedec4] bg-[#c5a572]/10 font-medium">
                  ★
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
