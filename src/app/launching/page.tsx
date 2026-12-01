"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Maximize2,
  Minimize2,
  Power,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { KendariLogo } from "@/components/Navbar";
import { playWelcomeSound } from "@/lib/sound";

type Stage = "ready" | "igniting" | "playing" | "finishing";

export default function LaunchingPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [stage, setStage] = useState<Stage>("ready");
  const [isPressed, setIsPressed] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [videoReady, setVideoReady] = useState<boolean>(false);

  // Sinkronisasi state tombol fullscreen dengan status browser
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFsChange);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Abaikan jika browser membatasi fullscreen
    }
  }, []);

  const redirectToMainApp = useCallback(() => {
    setStage("finishing");
    setTimeout(() => {
      if (typeof window !== "undefined") {
        const host = window.location.hostname.toLowerCase();
        if (host.includes("launchingbutadi")) {
          window.location.href = "https://butadi.vercel.app/?from=launching";
          return;
        }
      }
      router.push("/?from=launching");
    }, 850);
  }, [router]);

  const handleLaunchClick = useCallback(async () => {
    if (stage !== "ready") return;
    setIsPressed(true);

    // Mainkan efek suara seremonial singkat saat tombol emas ditekan
    void playWelcomeSound();

    // Fase kilatan cahaya emas singkat sebelum video dimulai
    setStage("igniting");

    const video = videoRef.current;
    setTimeout(async () => {
      setStage("playing");
      if (video) {
        try {
          video.currentTime = 0;
          video.muted = false;
          video.volume = 1;
          await video.play();
        } catch {
          // Fallback jika kebijakan browser memaksa muted terlebih dahulu
          try {
            video.muted = true;
            await video.play();
          } catch {
            // Jika gagal memutar, tetap arahkan ke aplikasi utama
            redirectToMainApp();
          }
        }
      }
    }, 520);
  }, [stage, redirectToMainApp]);

  const handleReplay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    setStage("playing");
    try {
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1;
      await video.play();
    } catch {
      // Abaikan
    }
  }, []);

  return (
    <div
      className="fixed inset-0 z-[200] overflow-hidden select-none flex flex-col items-center justify-center"
      style={{
        background:
          "radial-gradient(circle at 50% 30%, #1B3B82 0%, #0B1F47 52%, #030917 100%)",
      }}
    >
      {/* Preload Video Resmi Launching (langsung tampil layar penuh saat stage === 'playing') */}
      <div
        className={`fixed inset-0 z-30 bg-black flex items-center justify-center transition-opacity duration-700 ${
          stage === "playing"
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <video
          ref={videoRef}
          src="/videos/launching.mp4"
          preload="auto"
          playsInline
          onCanPlayThrough={() => setVideoReady(true)}
          onEnded={redirectToMainApp}
          className="w-full h-full object-contain bg-black"
        />

        {/* Kontrol Darurat Panitia (samar & hanya terlihat penuh saat diarahkan kursor) */}
        {stage === "playing" && (
          <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 opacity-20 hover:opacity-100 transition-opacity duration-300">
            <button
              type="button"
              onClick={handleReplay}
              className="px-3.5 py-2 rounded-xl bg-black/70 hover:bg-black/90 text-amber-200 border border-amber-400/30 text-xs font-semibold flex items-center gap-1.5 backdrop-blur-md"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Putar Ulang
            </button>
            <button
              type="button"
              onClick={redirectToMainApp}
              className="px-3.5 py-2 rounded-xl bg-[#F59E0B]/90 hover:bg-[#F59E0B] text-[#0F2C59] text-xs font-extrabold flex items-center gap-1.5 shadow-lg"
            >
              Masuk Aplikasi
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Efek Kilatan Cahaya Emas saat Tombol Ditekan (stage === 'igniting') */}
      <div
        className={`pointer-events-none fixed inset-0 z-40 transition-all duration-500 ${
          stage === "igniting"
            ? "opacity-100 scale-110"
            : "opacity-0 scale-95"
        }`}
        style={{
          background:
            "radial-gradient(circle at center, rgba(254,240,138,0.95) 0%, rgba(245,158,11,0.55) 45%, rgba(15,44,89,0.9) 100%)",
        }}
      />

      {/* Transisi Akhir Menuju Aplikasi Utama (stage === 'finishing') */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-700 ${
          stage === "finishing"
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 40%, #1E40AF 0%, #0F2C59 55%, #040D21 100%)",
        }}
      >
        <KendariLogo className="w-20 h-20 mb-4 animate-float-logo" />
        <p className="text-xl sm:text-2xl font-black tracking-wide bg-gradient-to-r from-white via-[#FDE68A] to-[#F59E0B] bg-clip-text text-transparent">
          MEMBUKA APLIKASI BUTADI...
        </p>
        <p className="text-xs sm:text-sm text-blue-200 mt-1.5">
          Dinas Pendidikan dan Kebudayaan Kota Kendari
        </p>
      </div>

      {/* === TAHAP 1: LAYAR SEREMONIAL & TOMBOL LAUNCHING 3D EMAS === */}
      {/* Latar Aurora Emas & Royal Navy */}
      <div className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full bg-gradient-to-tr from-[#F59E0B]/30 via-amber-200/20 to-sky-400/20 blur-3xl animate-aurora-pulse" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-amber-500/20 via-blue-600/20 to-indigo-700/25 blur-3xl animate-aurora-pulse" />
      <div className="pointer-events-none absolute top-1/3 -right-28 w-96 h-96 rounded-full bg-gradient-to-bl from-[#FDE68A]/20 to-amber-500/20 blur-3xl animate-aurora-pulse" />

      {/* Pola Partikel Cahaya Emas */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(253, 224, 71, 0.55) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Tombol Fullscreen di Pojok Kanan Atas untuk Operator Panggung */}
      {stage === "ready" && (
        <button
          type="button"
          onClick={toggleFullscreen}
          title={isFullscreen ? "Keluar Layar Penuh" : "Mode Layar Penuh"}
          className="fixed top-4 right-4 z-20 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-amber-100 border border-amber-300/30 backdrop-blur-md text-xs font-semibold flex items-center gap-1.5 transition-all"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Normal</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Layar Penuh</span>
            </>
          )}
        </button>
      )}

      {/* Konten Utama Seremonial */}
      <div
        className={`relative z-10 max-w-4xl w-full px-4 sm:px-6 py-6 flex flex-col items-center text-center transition-all duration-500 ${
          stage === "ready"
            ? "opacity-100 scale-100"
            : "opacity-0 scale-105 pointer-events-none"
        }`}
      >
        {/* Badge Grand Launching & Logo Kota Kendari */}
        <div className="flex flex-col items-center gap-3 mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 backdrop-blur-md border border-amber-300/40 shadow-[0_0_25px_rgba(245,158,11,0.25)]">
            <Sparkles className="w-4 h-4 text-[#FDE047] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-amber-200">
              Ceremonial Grand Launching
            </span>
            <Sparkles className="w-4 h-4 text-[#FDE047] animate-pulse" />
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <KendariLogo className="w-12 h-12 sm:w-16 sm:h-16 drop-shadow-[0_0_18px_rgba(245,158,11,0.45)]" />
            <div className="text-left">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                Pemerintah Kota Kendari
              </p>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none">
                <span className="bg-gradient-to-r from-white via-[#FEF08A] to-[#F59E0B] bg-clip-text text-transparent animate-text-shimmer">
                  APLIKASI BUTADI
                </span>
              </h1>
              <p className="text-[11px] sm:text-sm font-semibold text-blue-100 mt-0.5">
                Buku Tamu Digital &amp; E-Receptionist Terintegrasi
              </p>
            </div>
          </div>
        </div>

        {/* === TOMBOL LAUNCHING 3D EFEK EMAS INTERAKTIF === */}
        <div className="relative my-5 sm:my-7 flex items-center justify-center">
          {/* Aura Cahaya Emas Meluas */}
          <div className="pointer-events-none absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#F59E0B]/40 via-[#FEF08A]/25 to-amber-600/35 blur-3xl animate-aurora-pulse" />

          {/* Cincin Orbit Cahaya Emas Luar Berputar */}
          <div
            className="pointer-events-none absolute w-60 h-60 sm:w-68 sm:h-68 rounded-full p-[3px] animate-spin-slow opacity-90"
            style={{
              width: "16.5rem",
              height: "16.5rem",
              background:
                "conic-gradient(from 0deg, transparent 0%, #FDE047 20%, #F59E0B 38%, transparent 55%, #FEF08A 75%, #D97706 90%, transparent 100%)",
            }}
          >
            <div className="w-full h-full rounded-full bg-[#091A3C]/85" />
          </div>

          {/* Cincin Putus-putus Emas Berlawanan Arah */}
          <div
            className="pointer-events-none absolute rounded-full border-2 border-dashed border-amber-300/50 animate-spin-reverse-slow"
            style={{ width: "14.8rem", height: "14.8rem" }}
          />

          {/* Dudukan Logam Emas 3D (Base Bezel) */}
          <div
            className="relative rounded-full p-3.5 sm:p-4 transition-transform duration-200"
            style={{
              background:
                "linear-gradient(145deg, #FEF08A 0%, #D97706 38%, #78350F 78%, #F59E0B 100%)",
              boxShadow:
                "0 22px 50px rgba(0,0,0,0.7), 0 0 60px rgba(245,158,11,0.5), inset 0 3px 6px rgba(255,255,255,0.75), inset 0 -6px 12px rgba(69,26,3,0.85)",
            }}
          >
            {/* Cekungan Dalam (Recessed Housing) */}
            <div
              className="rounded-full p-2"
              style={{
                background:
                  "radial-gradient(circle at 50% 30%, #451A03 0%, #1C0A00 100%)",
                boxShadow: "inset 0 6px 16px rgba(0,0,0,0.9)",
              }}
            >
              {/* Tombol Utama 3D Emas Interaktif */}
              <button
                type="button"
                onClick={handleLaunchClick}
                aria-label="Tekan Tombol Grand Launching BUTADI"
                className={`group relative w-44 h-44 sm:w-48 sm:h-48 rounded-full flex flex-col items-center justify-center overflow-hidden cursor-pointer focus:outline-none transition-all duration-150 ${
                  isPressed
                    ? "translate-y-2 scale-[0.96]"
                    : "hover:-translate-y-1 hover:scale-[1.03] active:translate-y-2 active:scale-[0.96]"
                }`}
                style={{
                  background:
                    "radial-gradient(circle at 32% 24%, #FFFBEB 0%, #FDE047 22%, #F59E0B 56%, #B45309 86%, #78350F 100%)",
                  boxShadow: isPressed
                    ? "0 3px 0 #78350F, 0 6px 18px rgba(0,0,0,0.8), inset 0 4px 12px rgba(120,53,15,0.65)"
                    : "0 12px 0 #78350F, 0 18px 34px rgba(0,0,0,0.75), 0 0 35px rgba(253,224,71,0.65), inset 0 6px 14px rgba(255,255,255,0.85), inset 0 -8px 16px rgba(120,53,15,0.7)",
                }}
              >
                {/* Efek Pantulan Kaca 3D di Bagian Atas Tombol */}
                <div
                  className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-[72%] h-[36%] rounded-full opacity-70"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />

                {/* Kilauan Cahaya Diagonal Menyapu Permukaan Emas */}
                <div className="pointer-events-none absolute inset-0 w-1/2 h-[200%] -top-1/2 bg-gradient-to-r from-transparent via-white/65 to-transparent animate-light-sweep" />

                {/* Cincin Ukiran Dalam Tombol */}
                <div className="pointer-events-none absolute inset-2.5 rounded-full border-2 border-amber-100/60" />

                {/* Ikon & Teks Emboss di Tengah Tombol 3D Emas */}
                <div className="relative z-10 flex flex-col items-center justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-b from-[#78350F] to-[#451A03] flex items-center justify-center shadow-[inset_0_2px_6px_rgba(0,0,0,0.7),0_2px_6px_rgba(255,255,255,0.5)] mb-2 group-hover:scale-110 transition-transform">
                    <Power className="w-8 h-8 sm:w-9 sm:h-9 text-[#FEF08A] drop-shadow-[0_0_10px_rgba(254,240,138,0.95)]" />
                  </div>
                  <span className="text-base sm:text-lg font-black tracking-[0.16em] text-[#451A03] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)]">
                    LAUNCHING
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#78350F] mt-0.5">
                    TEKAN / KLIK
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Kartu Resmi Pejabat yang Meresmikan */}
        <div className="w-full max-w-2xl rounded-2xl bg-gradient-to-r from-white/5 via-white/10 to-white/5 backdrop-blur-md border border-amber-300/35 px-5 py-4 sm:px-8 sm:py-5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-amber-300 mb-1">
            Diresmikan Secara Resmi Oleh
          </p>
          <h2 className="text-lg sm:text-2xl lg:text-[26px] font-black tracking-tight bg-gradient-to-r from-[#FFFBEB] via-[#FDE047] to-[#F59E0B] bg-clip-text text-transparent">
            Ibu Hj. Saemina, S.Pd., M.Pd.
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-blue-100 mt-1">
            Kepala Dinas Pendidikan dan Kebudayaan Kota Kendari
          </p>
        </div>

        {/* Status Kesiapan Video (halus) */}
        <p className="mt-4 text-[11px] font-medium text-blue-200/80 flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              videoReady
                ? "bg-emerald-400 shadow-[0_0_8px_#34D399]"
                : "bg-amber-400 animate-pulse"
            }`}
          />
          {videoReady
            ? "Video seremonial siap diputar — Tekan tombol emas di atas untuk memulai"
            : "Menyiapkan video seremonial..."}
        </p>
      </div>
    </div>
  );
}
