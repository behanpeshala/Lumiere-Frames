"use client";

import { useState } from "react";
import {
  MessageCircle,
  CalendarDays,
  User,
  Camera,
  Mail,
  Phone,
  Sparkles,
  CheckCircle2,
  Clock,
  MapPin,
  Send,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const servicesList = [
  "Portrait Photography",
  "Graduation Photography",
  "Event & Celebration",
  "Bespoke / Commercial",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Portrait Photography");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setFeedback("");
    setWhatsappUrl("");

    // Open a blank tab during the click to prevent browser popup block
    const whatsappTab = window.open("about:blank", "_blank");

    const supabase = createClient();

    const fullMessage = `
${message.trim()}

Preferred Date: ${date || "Not decided"}
    `.trim();

    try {
      const { error } = await supabase.from("inquiries").insert({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        event_type: service,
        message: fullMessage,
      });

      if (error) {
        console.warn("Supabase record warning:", error);
      }

      const whatsappMessage = `
Hello LUMIERE FRAMES!

I would like to make a photography inquiry.

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Service: ${service}
Preferred Date: ${date || "Not decided"}

Session Vision / Details:
${message}

Thank you!
      `.trim();

      const url = `https://wa.me/94702243374?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      setFeedback("Inquiry initiated successfully! Connecting to WhatsApp...");
      setWhatsappUrl(url);

      if (whatsappTab) {
        whatsappTab.location.href = url;
      }
    } catch (err) {
      if (whatsappTab) {
        whatsappTab.close();
      }

      console.error("Inquiry submission error:", err);
      setFeedback(
        err instanceof Error
          ? err.message
          : "Unable to submit your inquiry. Please reach out via WhatsApp directly."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative bg-[#070707] px-5 sm:px-8 md:px-12 py-28 md:py-36 overflow-hidden border-t border-white/[0.08]"
    >
      {/* AMBIENT LIGHTING */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-[#c5a572]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10 grid gap-14 lg:grid-cols-12 items-start">

        {/* LEFT INFORMATION COLUMN */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#c5a572]/30 bg-[#c5a572]/5 w-fit mb-6">
            <Sparkles size={12} className="text-[#c5a572]" />
            <span className="text-[#eedec4] text-[10px] sm:text-xs tracking-[0.3em] uppercase font-medium">
              Start The Conversation
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light leading-[1.1] text-white">
            Have a story
            <br />
            worth{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#fff4e0] via-[#eedec4] to-[#c5a572]">
              capturing?
            </span>
          </h2>

          <p className="mt-6 text-gray-400 text-sm sm:text-base leading-relaxed font-light">
            Whether celebrating an academic achievement, capturing your individual essence,
            or hosting an unforgettable event — let’s create art together.
          </p>

          {/* CONTACT INFO TILES */}
          <div className="mt-10 space-y-4">
            <a
              href="https://wa.me/94702243374?text=Hi%20Lumiere%20Frames,%20I'd%20like%20to%20inquire%20about%20a%20photography%20shoot."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] hover:border-[#c5a572]/50 hover:bg-[#151515] transition-all group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] group-hover:scale-110 transition-transform">
                <MessageCircle size={22} />
              </div>
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400">
                  Instant WhatsApp
                </p>
                <p className="text-sm font-medium text-white group-hover:text-[#25D366] transition-colors">
                  +94 70 224 3374
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.08] bg-[#0f0f0f]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c5a572]/10 border border-[#c5a572]/30 text-[#c5a572]">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400">
                  Response Guarantee
                </p>
                <p className="text-sm font-medium text-white">
                  Within 2 to 4 Hours
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.08] bg-[#0f0f0f]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-gray-300">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400">
                  Studio & On-Location
                </p>
                <p className="text-sm font-medium text-white">
                  Colombo, Western Province & Island-wide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT BESPOKE INQUIRY FORM */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/[0.08] bg-[#0d0d0d]/90 backdrop-blur-xl p-8 sm:p-12 shadow-2xl relative"
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-2xl sm:text-3xl font-light text-white">
                  Reserve a <span className="text-[#c5a572] italic font-editorial font-normal">Date</span>
                </h3>
                <p className="text-xs text-gray-400 mt-1 font-light">
                  Tell us about your shoot & requirements.
                </p>
              </div>
              <Sparkles size={22} className="text-[#c5a572]" />
            </div>

            {/* SERVICE SELECTION PILLS */}
            <div className="mb-6">
              <label className="block text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-3 font-medium">
                Select Service Category *
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {servicesList.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setService(item)}
                    className={`px-4 py-3 rounded-xl text-xs tracking-wider text-left transition-all border ${
                      service === item
                        ? "bg-[#c5a572]/15 border-[#c5a572] text-[#eedec4] font-medium"
                        : "border-white/[0.08] bg-[#141414] text-gray-400 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              {/* Name */}
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-2">
                  Full Name *
                </label>
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-white/[0.08] bg-[#141414] focus-within:border-[#c5a572] transition-colors">
                  <User size={16} className="text-[#c5a572] shrink-0" />
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kasun Silva"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600 font-light"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-2">
                  Email Address *
                </label>
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-white/[0.08] bg-[#141414] focus-within:border-[#c5a572] transition-colors">
                  <Mail size={16} className="text-[#c5a572] shrink-0" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600 font-light"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              {/* Phone */}
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-2">
                  Phone / WhatsApp
                </label>
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-white/[0.08] bg-[#141414] focus-within:border-[#c5a572] transition-colors">
                  <Phone size={16} className="text-[#c5a572] shrink-0" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07X XXX XXXX"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600 font-light"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-2">
                  Estimated Shoot Date
                </label>
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-white/[0.08] bg-[#141414] focus-within:border-[#c5a572] transition-colors">
                  <CalendarDays size={16} className="text-[#c5a572] shrink-0" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent text-sm text-white outline-none font-light [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="mb-6">
              <label className="block text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-2">
                Session Vision & Details *
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your ideas, location preference, number of outfits or guest count..."
                className="w-full rounded-xl border border-white/[0.08] bg-[#141414] p-4 text-sm text-white outline-none focus:border-[#c5a572] placeholder:text-gray-600 font-light resize-none transition-colors"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="relative group overflow-hidden w-full flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d8ba88] via-[#c5a572] to-[#b38947] text-black py-4 px-8 text-xs tracking-[0.2em] uppercase font-semibold hover:opacity-95 transition-all shadow-[0_4px_25px_-5px_rgba(197,165,114,0.4)] disabled:opacity-50"
            >
              <Send size={15} />
              <span>{loading ? "SENDING INQUIRY..." : "SEND INQUIRY VIA WHATSAPP"}</span>
            </button>

            {/* FEEDBACK NOTICE */}
            {feedback && (
              <div className="mt-4 p-3.5 rounded-xl border border-[#c5a572]/40 bg-[#c5a572]/10 text-center text-xs text-[#eedec4]">
                {feedback}
              </div>
            )}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-center text-xs text-white underline underline-offset-4 hover:text-[#eedec4] transition-colors"
              >
                Click here if WhatsApp didn’t open automatically →
              </a>
            )}

            <p className="mt-4 text-center text-[10px] text-gray-500 tracking-wider">
              ✦ Fast response • No obligation • Custom tailored packages available
            </p>
          </form>
        </div>

      </div>
    </section>
  );
}
