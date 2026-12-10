"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Camera,
  Image as ImageIcon,
  MessageSquare,
  LogOut,
  ArrowUpRight,
  FolderOpen,
  Eye,
  Sparkles,
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  const [stats, setStats] = useState({
    totalPhotos: 0,
    publishedPhotos: 0,
    categories: 0,
  });

  useEffect(() => {
    async function checkAdmin() {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/admin/login");
        return;
      }

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();

      if (profileError || profile?.role !== "admin") {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      setEmail(user.email || "");

      const [photos, published, categories] = await Promise.all([
        supabase.from("photos").select("*", { count: "exact", head: true }),
        supabase
          .from("photos")
          .select("*", { count: "exact", head: true })
          .eq("is_published", true),
        supabase
          .from("categories")
          .select("*", { count: "exact", head: true }),
      ]);

      setStats({
        totalPhotos: photos.count ?? 0,
        publishedPhotos: published.count ?? 0,
        categories: categories.count ?? 0,
      });

      setLoading(false);
    }

    checkAdmin();
  }, [router, supabase]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070707] text-xs tracking-[0.3em] text-[#c5a572] uppercase">
        VERIFYING ADMIN CREDENTIALS...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#070707] text-white">
      {/* Header */}
      <header className="border-b border-white/[0.08] bg-[#090909]/90 backdrop-blur-xl px-6 py-5 md:px-12 sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#c5a572]/40 bg-[#c5a572]/10 flex items-center justify-center text-[#c5a572]">
              <Camera size={18} />
            </div>
            <span className="font-editorial text-xl tracking-[0.2em] font-medium">
              LUMIERE <span className="text-[#c5a572] italic font-normal">FRAMES</span>
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-400 transition hover:text-[#c5a572] px-4 py-2 rounded-full border border-white/10 hover:border-[#c5a572]/40"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Dashboard */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#c5a572]/30 bg-[#c5a572]/5 mb-4">
            <Sparkles size={11} className="text-[#c5a572]" />
            <span className="text-[#eedec4] text-[10px] tracking-[0.3em] uppercase font-medium">
              Studio Management
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-light">
            Welcome, <span className="font-editorial italic text-[#eedec4]">Curator</span>
          </h1>

          <p className="mt-2 text-xs text-[#c5a572] tracking-wider">
            {email}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 font-light">
            Monitor client inquiries, publish new photographs to your public gallery,
            and manage portfolio categories from this dashboard.
          </p>
        </div>

        {/* Statistics Tiles */}
        <div className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0e0e0e] p-7 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <ImageIcon className="text-[#c5a572]" size={24} />
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">
                TOTAL ARCHIVE
              </span>
            </div>
            <h2 className="mt-6 font-editorial text-5xl font-light text-white">
              {stats.totalPhotos}
            </h2>
            <p className="mt-2 text-xs text-gray-400">
              Total Portfolio Photographs
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0e0e0e] p-7 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <Eye className="text-emerald-400" size={24} />
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">
                LIVE ON WEB
              </span>
            </div>
            <h2 className="mt-6 font-editorial text-5xl font-light text-white">
              {stats.publishedPhotos}
            </h2>
            <p className="mt-2 text-xs text-gray-400">
              Published Photographs
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0e0e0e] p-7 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <FolderOpen className="text-[#c5a572]" size={24} />
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">
                CATEGORIES
              </span>
            </div>
            <h2 className="mt-6 font-editorial text-5xl font-light text-white">
              {stats.categories}
            </h2>
            <p className="mt-2 text-xs text-gray-400">
              Active Gallery Categories
            </p>
          </div>
        </div>

        {/* Management Actions */}
        <div>
          <p className="mb-5 text-[11px] tracking-[0.3em] uppercase text-[#c5a572] font-medium">
            Management Consoles
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/admin/dashboard/photos"
              className="group rounded-3xl border border-white/[0.08] bg-[#0e0e0e] p-8 sm:p-10 transition-all duration-300 hover:border-[#c5a572]/50 hover:bg-[#121212]"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-[#c5a572]/10 border border-[#c5a572]/30 text-[#c5a572]">
                  <ImageIcon size={26} />
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-gray-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#c5a572]"
                />
              </div>

              <h3 className="mt-8 text-2xl font-light text-white group-hover:text-[#eedec4] transition-colors">
                Photo Manager
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-400 font-light">
                Upload new high-resolution photographs, assign categories, feature spotlight photos,
                and publish or unpublish items.
              </p>

              <p className="mt-6 text-xs tracking-[0.2em] uppercase text-[#c5a572] font-medium">
                LAUNCH PHOTO CONSOLE →
              </p>
            </Link>

            <Link
              href="/admin/dashboard/inquiries"
              className="group rounded-3xl border border-white/[0.08] bg-[#0e0e0e] p-8 sm:p-10 transition-all duration-300 hover:border-[#c5a572]/50 hover:bg-[#121212]"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-[#c5a572]/10 border border-[#c5a572]/30 text-[#c5a572]">
                  <MessageSquare size={26} />
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-gray-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#c5a572]"
                />
              </div>

              <h3 className="mt-8 text-2xl font-light text-white group-hover:text-[#eedec4] transition-colors">
                Client Inquiries
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-400 font-light">
                Review submitted requests from customers, contact clients directly on WhatsApp,
                and track booking statuses.
              </p>

              <p className="mt-6 text-xs tracking-[0.2em] uppercase text-[#c5a572] font-medium">
                VIEW CLIENT INQUIRIES →
              </p>
            </Link>
          </div>
        </div>

        {/* Website Link */}
        <div className="mt-14 border-t border-white/[0.08] pt-8 flex items-center justify-between">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 text-xs text-gray-400 transition hover:text-[#c5a572] tracking-wider uppercase"
          >
            <span>Open Live Website</span>
            <ArrowUpRight size={14} />
          </Link>

          <span className="text-[10px] text-gray-600 tracking-widest">
            LUMIERE FRAMES ENGINE
          </span>
        </div>
      </section>
    </main>
  );
}
