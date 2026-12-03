"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { Sekolah } from "@/types/butadi";
import { ISOLATED_SCHOOL_SESSION_KEY, KendariLogo } from "@/components/Navbar";

interface SchoolPendingModalProps {
  sekolah: Sekolah;
  onRefresh?: () => void;
  onClose?: () => void;
}

export function SchoolPendingModal({
  sekolah,
  onRefresh,
  onClose,
}: SchoolPendingModalProps) {
  const router = useRouter();

  const handleBackToGateway = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(ISOLATED_SCHOOL_SESSION_KEY);
    }
    if (onClose) {
      onClose();
      return;
    }
    router.replace("/sekolah");
  };

  const handleCheckAgain = () => {
    if (onRefresh) {
      onRefresh();
    } else if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border-2 border-amber-400 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header Peringatan */}
        <div className="bg-gradient-to-br from-[#0F2C59] via-[#1E40AF] to-[#0F2C59] text-white p-6 text-center space-y-3 border-b-4 border-[#F59E0B]">
          <div className="flex justify-center">
            <div className="relative">
              <KendariLogo className="w-14 h-14" />
              <div className="w-7 h-7 rounded-full bg-amber-400 text-[#0F2C59] flex items-center justify-center absolute -bottom-1 -right-1 shadow-lg animate-pulse">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-[#0F2C59] text-[10px] font-extrabold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            <span>Menunggu Aktivasi Admin Dinas</span>
          </span>

          <h2 className="text-lg sm:text-xl font-extrabold leading-snug">
            Aplikasi Sekolah Belum Diaktivasi
          </h2>
        </div>

        {/* Isi Peringatan */}
        <div className="p-6 space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 space-y-2">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <p className="font-extrabold text-sm text-[#0F2C59]">
                  {sekolah.nama_sekolah}
                </p>
                <p className="font-mono text-[11px] text-slate-600 mb-1.5">
                  NPSN: {sekolah.npsn} &bull; Kepsek: {sekolah.kepala_sekolah}
                </p>
                <p>
                  Sekolah Anda sudah terdaftar di sistem{" "}
                  <strong>BUTADI Dikbud Kendari</strong>, namun saat ini{" "}
                  <strong className="text-rose-700">
                    belum diaktivasi oleh Admin Dinas Pendidikan Kota Kendari
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed text-center">
            Silakan hubungi <strong>Admin Dinas Pendidikan Kota Kendari</strong>{" "}
            untuk melakukan aktivasi akun sekolah Anda. Setelah diaktivasi,
            klik tombol <strong>Cek Status Aktivasi</strong> di bawah ini.
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleCheckAgain}
              className="flex-1 py-3 px-4 rounded-xl bg-[#0F2C59] hover:bg-[#1E40AF] text-white text-xs font-extrabold shadow flex items-center justify-center gap-2 transition"
            >
              <RefreshCw className="w-4 h-4 text-[#F59E0B]" />
              <span>Cek Status Aktivasi</span>
            </button>
            <button
              type="button"
              onClick={handleBackToGateway}
              className="py-3 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tutup / Kembali</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
