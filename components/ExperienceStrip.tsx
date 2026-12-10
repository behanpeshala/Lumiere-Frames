import { Sparkles, Camera, Heart, Award } from "lucide-react";

const items = [
  { icon: Camera, text: "EDITORIAL PORTRAITS" },
  { icon: Sparkles, text: "SIGNATURE GRADUATION FRAMES" },
  { icon: Heart, text: "INTIMATE WEDDINGS & CELEBRATIONS" },
  { icon: Award, text: "HIGH-END COLOR RETOUCHING" },
  { icon: Camera, text: "NATURAL LIGHT STORYTELLING" },
  { icon: Sparkles, text: "STUDIO & ON-LOCATION PRODUCTION" },
];

export default function ExperienceStrip() {
  return (
    <div className="relative w-full overflow-hidden border-y border-white/[0.08] bg-[#090909] py-5">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#070707] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#070707] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-3.5 text-xs tracking-[0.28em] text-gray-300 font-medium uppercase"
            >
              <Icon size={13} className="text-[#c5a572]" />
              <span className="hover:text-[#eedec4] transition-colors">{item.text}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a572]/40 ml-4" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
