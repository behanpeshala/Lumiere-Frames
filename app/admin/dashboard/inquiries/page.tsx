
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Camera,
  ArrowLeft,
  Mail,
  Phone,
  MessageCircle,
  Trash2,
  RefreshCw,
} from "lucide-react";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  event_type: string | null;
  message: string;
  status: string;
  created_at: string;
};

export default function InquiriesPage() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function loadInquiries() {
    setLoading(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/admin/login");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      await supabase.auth.signOut();
      router.replace("/admin/login");
      return;
    }

    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setInquiries((data ?? []) as Inquiry[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadInquiries();
  }, []);

  async function updateStatus(id: string, status: string) {
    setUpdatingId(id);
    setError("");

    const { error } = await supabase
      .from("inquiries")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      setInquiries((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      );
    }

    setUpdatingId(null);
  }

  async function deleteInquiry(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this inquiry?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("inquiries")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      setInquiries((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  }

  function getWhatsAppLink(phone: string | null) {
    if (!phone) return null;

    const digits = phone.replace(/\D/g, "");
    const internationalNumber = digits.startsWith("0")
      ? `94${digits.slice(1)}`
      : digits;

    return `https://wa.me/${internationalNumber}`;
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="border-b border-white/10 bg-[#080808] px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Camera className="text-[#c5a572]" size={25} />
            <span className="text-sm tracking-[0.2em] md:text-lg">
              LUMIERE <span className="text-[#c5a572]">FRAMES</span>
            </span>
          </Link>

          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#c5a572]"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs tracking-[0.4em] text-[#c5a572]">
              ADMINISTRATION
            </p>
            <h1 className="mt-4 text-3xl font-light md:text-5xl">
              Customer <span className="text-[#c5a572]">Inquiries.</span>
            </h1>
            <p className="mt-3 text-sm text-gray-400">
              Manage photography booking requests.
            </p>
          </div>

          <button
            onClick={loadInquiries}
            disabled={loading}
            className="flex items-center gap-2 border border-white/15 px-5 py-3 text-xs tracking-widest hover:border-[#c5a572]"
          >
            <RefreshCw size={15} />
            REFRESH
          </button>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "TOTAL INQUIRIES",
              value: inquiries.length,
            },
            {
              label: "NEW",
              value: inquiries.filter((i) => i.status === "new").length,
            },
            {
              label: "COMPLETED",
              value: inquiries.filter((i) => i.status === "completed").length,
            },
          ].map((stat) => (
            <div key={stat.label} className="border border-white/10 bg-[#111] p-6">
              <p className="text-xs tracking-widest text-gray-500">
                {stat.label}
              </p>
              <p className="mt-4 text-3xl font-light text-[#c5a572]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-6 border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <p className="py-20 text-center text-sm tracking-widest text-[#c5a572]">
            LOADING INQUIRIES...
          </p>
        ) : inquiries.length === 0 ? (
          <div className="border border-white/10 bg-[#111] py-20 text-center">
            <MessageCircle className="mx-auto text-[#c5a572]" size={35} />
            <h2 className="mt-5 text-xl font-light">No inquiries yet</h2>
            <p className="mt-2 text-sm text-gray-500">
              Customer requests will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5">
            {inquiries.map((inquiry) => {
              const whatsappLink = getWhatsAppLink(inquiry.phone);

              return (
                <article
                  key={inquiry.id}
                  className="border border-white/10 bg-[#111] p-6 md:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div>
                      <p className="text-xs tracking-widest text-[#c5a572]">
                        {inquiry.event_type || "Photography Inquiry"}
                      </p>
                      <h2 className="mt-2 text-2xl font-light">
                        {inquiry.name}
                      </h2>
                      <p className="mt-2 text-xs text-gray-500">
                        {new Date(inquiry.created_at).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={inquiry.status}
                        disabled={updatingId === inquiry.id}
                        onChange={(e) =>
                          updateStatus(inquiry.id, e.target.value)
                        }
                        className="border border-white/15 bg-[#080808] px-3 py-3 text-xs text-white outline-none"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="completed">Completed</option>
                      </select>

                      <button
                        onClick={() => deleteInquiry(inquiry.id)}
                        aria-label="Delete inquiry"
                        className="border border-red-500/30 p-3 text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                    <a
                      href={`mailto:${inquiry.email}`}
                      className="flex items-center gap-3 text-sm text-gray-300 hover:text-[#c5a572]"
                    >
                      <Mail size={17} className="text-[#c5a572]" />
                      {inquiry.email}
                    </a>

                    {inquiry.phone && (
                      <a
                        href={`tel:${inquiry.phone}`}
                        className="flex items-center gap-3 text-sm text-gray-300 hover:text-[#c5a572]"
                      >
                        <Phone size={17} className="text-[#c5a572]" />
                        {inquiry.phone}
                      </a>
                    )}
                  </div>

                  <div className="mt-6">
                    <p className="text-xs tracking-widest text-gray-500">
                      MESSAGE
                    </p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-300">
                      {inquiry.message}
                    </p>
                  </div>

                  {whatsappLink && (
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-2 bg-[#25D366] px-5 py-3 text-xs font-medium tracking-widest text-black hover:bg-white"
                    >
                      <MessageCircle size={17} />
                      CONTACT VIA WHATSAPP
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
