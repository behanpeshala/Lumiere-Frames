"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Camera, Lock, Mail, ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error: loginError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (loginError || !data.user) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } =
      await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

    if (profileError || profile?.role !== "admin") {
      await supabase.auth.signOut();
      setError("You are not authorized as an administrator.");
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#070707] px-5 py-12 relative overflow-hidden">
      {/* AMBIENT GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#c5a572]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-md rounded-3xl border border-white/[0.08] bg-[#0d0d0d]/90 backdrop-blur-2xl p-8 sm:p-10 shadow-2xl relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-[#c5a572] transition-colors mb-6 tracking-wider"
        >
          <ArrowLeft size={14} />
          <span>Back to public site</span>
        </Link>

        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#c5a572]/40 bg-[#c5a572]/10 text-[#c5a572]">
            <Camera size={26} />
          </div>

          <h1 className="font-editorial text-2xl tracking-[0.2em] text-white font-medium">
            LUMIERE <span className="text-[#c5a572] italic font-normal">FRAMES</span>
          </h1>

          <p className="mt-2 text-xs tracking-[0.25em] uppercase text-gray-400 font-medium">
            Administrator Portal
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-xs tracking-wider text-gray-300 font-medium uppercase">
              Email Address
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#141414] px-4 py-3.5 focus-within:border-[#c5a572] transition-colors">
              <Mail size={16} className="text-[#c5a572] shrink-0" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lumiereframes.com"
                className="w-full bg-transparent text-sm text-white outline-none font-light placeholder:text-gray-600"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-wider text-gray-300 font-medium uppercase">
              Secure Password
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#141414] px-4 py-3.5 focus-within:border-[#c5a572] transition-colors">
              <Lock size={16} className="text-[#c5a572] shrink-0" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-transparent text-sm text-white outline-none font-light placeholder:text-gray-600"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-center text-xs text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-[#eedec4] via-[#c5a572] to-[#b38947] py-4 text-xs font-semibold tracking-[0.2em] uppercase text-black transition-all hover:opacity-90 disabled:opacity-50 shadow-[0_4px_20px_-3px_rgba(197,165,114,0.3)] mt-2"
          >
            {loading ? "AUTHENTICATING..." : "SIGN IN TO DASHBOARD"}
          </button>
        </form>

        <p className="mt-8 text-center text-[10px] text-gray-500 tracking-widest">
          ✦ LUMIERE FRAMES STUDIO • RESTRICTED ACCESS
        </p>
      </div>
    </main>
  );
}
