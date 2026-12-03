"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  School,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { KendariLogo } from "@/components/Navbar";

export const DINAS_AUTH_STORAGE_KEY = "butadi_dinas_induk_auth_v1";
const DINAS_USERNAME =
  process.env.NEXT_PUBLIC_DINAS_USERNAME || "adminbutadi";
const DINAS_PASSWORD =
  process.env.NEXT_PUBLIC_DINAS_PASSWORD || "#adminbutadi123";

export function DinasAuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [checked, setChecked] = useState<boolean>(false);
  const [isLaunchingHost, setIsLaunchingHost] = useState<boolean>(false);

  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsLaunchingHost(
      window.location.hostname.toLowerCase().includes("launchingbutadi")
    );
    const saved = sessionStorage.getItem(DINAS_AUTH_STORAGE_KEY);
    if (saved === "authenticated") {
      setUnlocked(true);
    }
    setChecked(true);

    const handleLockEvent = () => {
      sessionStorage.removeItem(DINAS_AUTH_STORAGE_KEY);
      setUnlocked(false);
      setUsername("");
      setPassword("");
      setErrorMsg(null);
    };

    window.addEventListener("butadi:lock-dinas", handleLockEvent);
    return () => {
      window.removeEventListener("butadi:lock-dinas", handleLockEvent);
    };
  }, []);

  // Rute publik / sekolah / launching yang tidak memerlukan login Portal Induk Dinas
  const isExemptRoute =
    pathname?.startsWith("/daftar-sekolah") ||
    pathname?.startsWith("/sekolah") ||
    pathname?.startsWith("/launching") ||
    (isLaunchingHost && pathname === "/");

  if (isExemptRoute) {
    return <>{children}</>;
  }

  if (!checked) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-[#0F2C59] border-t-[#F59E0B] animate-spin" />
      </div>
    );
  }

  if (unlocked) {
    return <>{children}</>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      username.trim() === DINAS_USERNAME &&
      password.trim() === DINAS_PASSWORD
    ) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem(DINAS_AUTH_STORAGE_KEY, "authenticated");
        window.dispatchEvent(new Event("butadi:dinas-auth-changed"));
      }
      setErrorMsg(null);
      setUnlocked(true);
    } else {
      setErrorMsg(
        "Username atau Passcode Admin Dinas tidak sesuai. Akses Portal Induk ditolak."
      );
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10 sm:py-14">
      <div className="bg-white rounded-3xl shadow-2xl border-2 border-[#0F2C59] overflow-hidden tenun-card-watermark">
        {/* Header Portal Induk Terproteksi */}
        <div className="bg-gradient-to-br from-[#0F2C59] via-[#1E40AF] to-[#0F2C59] text-white p-6 text-center space-y-2.5 border-b-4 border-[#F59E0B]">
          <div className="flex justify-center">
            <div className="relative">
              <KendariLogo className="w-14 h-14" />
              <div className="w-6 h-6 rounded-full bg-[#F59E0B] text-[#0F2C59] flex items-center justify-center absolute -bottom-1 -right-1 shadow">
                <Lock className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#F59E0B] text-[#0F2C59] text-[10px] font-extrabold uppercase tracking-wider">
            Akses Terbatas &bull; Portal Induk Dinas
          </span>
          <h1 className="text-xl font-extrabold">
            Login Admin Dinas Pendidikan
          </h1>
          <p className="text-xs text-blue-100 leading-relaxed">
            Portal induk <strong>BUTADI Dikbud Kendari</strong> hanya dapat
            diakses oleh Administrator Dinas Pendidikan dan Kebudayaan Kota
            Kendari.
          </p>
        </div>

        {/* Form Login */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold text-center">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#1E40AF]" />
              <span>Username Admin Dinas</span>
            </label>
            <input
              type="text"
              required
              autoFocus
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Masukkan username..."
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 text-sm font-mono focus:ring-2 focus:ring-[#1E40AF] focus:border-[#1E40AF] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Password / Passcode</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Masukkan password..."
                className="w-full pl-4 pr-11 py-3 rounded-xl border-2 border-slate-300 text-sm font-mono focus:ring-2 focus:ring-[#1E40AF] focus:border-[#1E40AF] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#0F2C59] hover:bg-[#1E40AF] text-white font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
            <span>Masuk Portal Induk Dinas</span>
          </button>

          {/* Tautan Khusus Pihak Sekolah */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <p className="text-[11px] font-bold text-slate-500 text-center">
              Apakah Anda berasal dari Satuan Pendidikan / Sekolah?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/sekolah"
                className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
              >
                <School className="w-3.5 h-3.5 text-[#1E40AF]" />
                <span>Gerbang Sekolah</span>
              </Link>
              <Link
                href="/daftar-sekolah"
                className="py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
              >
                <UserPlus className="w-3.5 h-3.5 text-amber-700" />
                <span>Daftar Sekolah</span>
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
