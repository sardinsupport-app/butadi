"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  MapPin,
  Phone,
  Plus,
  School,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { useButadi } from "@/context/ButadiContext";
import { JenjangSekolah, Sekolah } from "@/types/butadi";
import { DEFAULT_UNIT_LAYANAN_SEKOLAH } from "@/lib/supabase";
import { KendariLogo } from "@/components/Navbar";

const KECAMATAN_KENDARI = [
  "Abeli",
  "Baruga",
  "Kadia",
  "Kambu",
  "Kendari",
  "Kendari Barat",
  "Mandonga",
  "Nambo",
  "Poasia",
  "Puuwatu",
  "Wua-Wua",
];

export default function DaftarSekolahMandiriPage() {
  const { sekolahList, registerSekolahMandiri } = useButadi();

  const [npsn, setNpsn] = useState("");
  const [namaSekolah, setNamaSekolah] = useState("");
  const [jenjang, setJenjang] = useState<JenjangSekolah>("SD");
  const [kecamatan, setKecamatan] = useState("Kadia");
  const [alamat, setAlamat] = useState("");
  const [kepalaSekolah, setKepalaSekolah] = useState("");
  const [nipKepsek, setNipKepsek] = useState("");
  const [noWaSekolah, setNoWaSekolah] = useState("");
  const [passcode, setPasscode] = useState("");
  const [confirmPasscode, setConfirmPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [unitLayanan, setUnitLayanan] = useState<string[]>(
    DEFAULT_UNIT_LAYANAN_SEKOLAH
  );
  const [newUnit, setNewUnit] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [registeredSchool, setRegisteredSchool] = useState<Sekolah | null>(
    null
  );
  const [originUrl, setOriginUrl] = useState("https://butadi.vercel.app");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOriginUrl(window.location.origin);
    }
  }, []);

  const existingDuplicate = npsn.trim()
    ? sekolahList.find(
        (s) => s.npsn.toLowerCase() === npsn.trim().toLowerCase()
      )
    : undefined;

  const handleAddUnit = () => {
    const val = newUnit.trim();
    if (!val || unitLayanan.includes(val)) return;
    setUnitLayanan((prev) => [...prev, val]);
    setNewUnit("");
  };

  const handleRemoveUnit = (unit: string) => {
    if (unitLayanan.length <= 1) return;
    setUnitLayanan((prev) => prev.filter((u) => u !== unit));
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Abaikan jika clipboard ditolak
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanedNpsn = npsn.trim();
    if (!/^\d{8}$/.test(cleanedNpsn)) {
      setErrorMsg("NPSN harus terdiri dari 8 digit angka yang valid.");
      return;
    }

    if (existingDuplicate) {
      setErrorMsg(
        `NPSN ${cleanedNpsn} sudah terdaftar atas nama ${existingDuplicate.nama_sekolah}.`
      );
      return;
    }

    if (passcode.trim().length < 6) {
      setErrorMsg(
        "Passcode Admin Sekolah minimal 6 karakter demi keamanan data sekolah."
      );
      return;
    }

    if (passcode.trim() !== confirmPasscode.trim()) {
      setErrorMsg("Konfirmasi Passcode tidak cocok. Silakan periksa kembali.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await registerSekolahMandiri({
        npsn: cleanedNpsn,
        nama_sekolah: namaSekolah,
        jenjang,
        kecamatan,
        alamat,
        kepala_sekolah: kepalaSekolah,
        nip_kepsek: nipKepsek,
        no_wa_sekolah: noWaSekolah,
        passcode,
        unit_layanan: unitLayanan,
      });

      if (!res.ok || !res.sekolah) {
        setErrorMsg(res.message);
        return;
      }

      setRegisteredSchool(res.sekolah);
    } finally {
      setSubmitting(false);
    }
  };

  if (registeredSchool) {
    const portalTamuUrl = `${originUrl}/sekolah/${registeredSchool.npsn}`;
    const portalKioskUrl = `${originUrl}/sekolah/${registeredSchool.npsn}/kiosk`;
    const portalAdminUrl = `${originUrl}/sekolah/${registeredSchool.npsn}/admin`;

    return (
      <div className="max-w-2xl mx-auto px-4 py-10 sm:py-14">
        <div className="bg-white rounded-3xl shadow-2xl border-2 border-[#0F2C59] overflow-hidden tenun-card-watermark">
          <div className="bg-gradient-to-br from-[#0F2C59] via-[#1E40AF] to-[#0F2C59] text-white p-6 sm:p-8 text-center space-y-3 border-b-4 border-[#F59E0B]">
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 border border-amber-300/40 flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-9 h-9 text-emerald-300" />
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-[#0F2C59] text-[11px] font-extrabold uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" />
              <span>Terdaftar &bull; Menunggu Aktivasi Admin Dinas</span>
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold">
              Pendaftaran Sekolah Berhasil!
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 max-w-lg mx-auto">
              Data <strong>{registeredSchool.nama_sekolah}</strong> (NPSN:{" "}
              <span className="font-mono font-bold">
                {registeredSchool.npsn}
              </span>
              ) telah masuk ke database induk Dinas Pendidikan dan Kebudayaan
              Kota Kendari.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {/* Peringatan Aktivasi */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <p className="font-extrabold text-amber-900 mb-0.5">
                  Status Akun: Belum Diaktivasi
                </p>
                <p>
                  Aplikasi Buku Tamu Sekolah hanya dapat digunakan setelah{" "}
                  <strong>Admin Dinas Pendidikan Kota Kendari</strong>{" "}
                  melakukan aktivasi pada dashboard induk. Silakan simpan tautan
                  akses khusus sekolah Anda di bawah ini.
                </p>
              </div>
            </div>

            {/* Ringkasan Identitas & Passcode */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] font-bold text-slate-400 uppercase">
                  Kepala Sekolah
                </p>
                <p className="font-extrabold text-[#0F2C59] mt-0.5">
                  {registeredSchool.kepala_sekolah}
                </p>
                <p className="text-slate-500 mt-0.5">
                  {registeredSchool.jenjang} &bull; Kec.{" "}
                  {registeredSchool.kecamatan}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200">
                <p className="text-[11px] font-bold text-amber-700 uppercase">
                  Passcode Admin Sekolah Anda
                </p>
                <p className="font-mono font-extrabold text-base text-[#0F2C59] mt-0.5">
                  {registeredSchool.passcode}
                </p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Simpan baik-baik untuk membuka Portal Admin Sekolah.
                </p>
              </div>
            </div>

            {/* 3 Tautan Khusus Sekolah */}
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold text-[#0F2C59] uppercase tracking-wider">
                Tautan Khusus Sekolah (Berdasarkan NPSN)
              </p>

              {[
                {
                  key: "tamu",
                  label: "1. Link Buku Tamu Sekolah (Untuk Tamu / Orang Tua)",
                  url: portalTamuUrl,
                },
                {
                  key: "kiosk",
                  label: "2. Link Layar Kiosk & QR Code Lobi Sekolah",
                  url: portalKioskUrl,
                },
                {
                  key: "admin",
                  label: "3. Link Portal Admin / Operator Sekolah",
                  url: portalAdminUrl,
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-slate-600">
                      {item.label}
                    </p>
                    <p className="text-xs font-mono text-[#1E40AF] truncate">
                      {item.url}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.key, item.url)}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-[#0F2C59] hover:bg-[#1E40AF] text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    {copiedKey === item.key ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#F59E0B]" />
                        <span>Salin Link</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <Link
                href={`/sekolah/${registeredSchool.npsn}`}
                className="flex-1 py-3 px-4 rounded-xl bg-[#0F2C59] hover:bg-[#1E40AF] text-white text-xs font-extrabold text-center shadow transition"
              >
                Cek Status Portal Sekolah ({registeredSchool.npsn})
              </Link>
              <Link
                href="/sekolah"
                className="py-3 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold text-center transition"
              >
                Ke Gerbang Sekolah
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header Banner */}
        <div className="bg-gradient-to-br from-[#0F2C59] via-[#1E40AF] to-[#0F2C59] text-white p-6 sm:p-8 border-b-4 border-[#F59E0B]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <KendariLogo className="w-14 h-14 shrink-0" />
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#F59E0B] text-[#0F2C59] text-[10px] font-extrabold uppercase tracking-wider">
                <School className="w-3.5 h-3.5" />
                <span>Registrasi Satuan Pendidikan • Kota Kendari</span>
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold">
                Pendaftaran Mandiri Aplikasi BUTADI Sekolah
              </h1>
              <p className="text-xs text-blue-100 leading-relaxed">
                Formulir khusus bagi Kepala Sekolah untuk mendaftarkan sekolah
                berdasarkan <strong>NPSN</strong>. Data sekolah akan tercatat di
                sistem induk{" "}
                <strong>Dinas Pendidikan dan Kebudayaan Kota Kendari</strong>{" "}
                dan menunggu aktivasi Admin Dinas sebelum digunakan.
              </p>
            </div>
          </div>
        </div>

        {/* Form Pendaftaran */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          {errorMsg && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Bagian 1: Identitas Sekolah */}
          <div className="space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] flex items-center gap-2 border-b border-slate-200 pb-2">
              <Building2 className="w-4 h-4 text-[#1E40AF]" />
              <span>1. Data Satuan Pendidikan</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Kode NPSN (8 Digit Angka) *
                </label>
                <input
                  type="text"
                  required
                  maxLength={8}
                  inputMode="numeric"
                  value={npsn}
                  onChange={(e) => {
                    setNpsn(e.target.value.replace(/\D/g, ""));
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Contoh: 40402601"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-[#1E40AF] outline-none"
                />
                {existingDuplicate && (
                  <p className="mt-1.5 text-[11px] font-bold text-rose-600 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      NPSN ini sudah terdaftar ({existingDuplicate.nama_sekolah}
                      ).{" "}
                      <Link
                        href={`/sekolah/${existingDuplicate.npsn}`}
                        className="underline text-[#1E40AF]"
                      >
                        Buka Portal
                      </Link>
                    </span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Jenjang Pendidikan *
                </label>
                <select
                  value={jenjang}
                  onChange={(e) => setJenjang(e.target.value as JenjangSekolah)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-[#1E40AF] outline-none"
                >
                  <option value="TK/PAUD">TK / PAUD</option>
                  <option value="SD">SD / Sederajat</option>
                  <option value="SMP">SMP / Sederajat</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama Resmi Sekolah *
                </label>
                <input
                  type="text"
                  required
                  value={namaSekolah}
                  onChange={(e) => setNamaSekolah(e.target.value)}
                  placeholder="Contoh: SMP Negeri 5 Kendari"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-[#1E40AF] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Kecamatan *
                </label>
                <select
                  value={kecamatan}
                  onChange={(e) => setKecamatan(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-[#1E40AF] outline-none"
                >
                  {KECAMATAN_KENDARI.map((kec) => (
                    <option key={kec} value={kec}>
                      {kec}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#1E40AF]" />
                <span>Alamat Lengkap Sekolah *</span>
              </label>
              <input
                type="text"
                required
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                placeholder="Jl. ... Kel. ... Kota Kendari"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-[#1E40AF] outline-none"
              />
            </div>
          </div>

          {/* Bagian 2: Kepala Sekolah & Kontak */}
          <div className="space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] flex items-center gap-2 border-b border-slate-200 pb-2">
              <GraduationCap className="w-4 h-4 text-[#1E40AF]" />
              <span>2. Identitas Kepala Sekolah &amp; Kontak</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama Lengkap Kepala Sekolah *
                </label>
                <input
                  type="text"
                  required
                  value={kepalaSekolah}
                  onChange={(e) => setKepalaSekolah(e.target.value)}
                  placeholder="Nama lengkap beserta gelar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-[#1E40AF] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  NIP Kepala Sekolah (Opsional)
                </label>
                <input
                  type="text"
                  value={nipKepsek}
                  onChange={(e) => setNipKepsek(e.target.value)}
                  placeholder="Contoh: 19720512 199802 1 003"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-[#1E40AF] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#1E40AF]" />
                <span>Nomor WhatsApp Resmi Sekolah / Kepala Sekolah *</span>
              </label>
              <input
                type="tel"
                required
                value={noWaSekolah}
                onChange={(e) => setNoWaSekolah(e.target.value)}
                placeholder="Contoh: 0811400xxxx"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-[#1E40AF] outline-none"
              />
            </div>
          </div>

          {/* Bagian 3: Keamanan & Unit Layanan */}
          <div className="space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] flex items-center gap-2 border-b border-slate-200 pb-2">
              <KeyRound className="w-4 h-4 text-[#F59E0B]" />
              <span>3. Keamanan Akses &amp; Unit Layanan Sekolah</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Buat Passcode Admin Sekolah (Min. 6 Karakter) *
                </label>
                <div className="relative">
                  <input
                    type={showPasscode ? "text" : "password"}
                    required
                    minLength={6}
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Contoh: smpn5kdi2026"
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-[#1E40AF] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPasscode ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Konfirmasi Passcode Admin *
                </label>
                <input
                  type={showPasscode ? "text" : "password"}
                  required
                  minLength={6}
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  placeholder="Ketik ulang passcode"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-[#1E40AF] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Daftar Tujuan / Unit Layanan di Sekolah
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {unitLayanan.map((u) => (
                  <span
                    key={u}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#0F2C59] border border-blue-200 text-xs font-semibold"
                  >
                    <span>{u}</span>
                    {unitLayanan.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveUnit(u)}
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newUnit}
                  onChange={(e) => setNewUnit(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddUnit();
                    }
                  }}
                  placeholder="Tambah unit layanan lain (mis. Perpustakaan / Bendahara BOS)..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
                <button
                  type="button"
                  onClick={handleAddUnit}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
            <span>
              Setelah dikirim, data sekolah Anda langsung tercatat di{" "}
              <strong>Dinas Pendidikan dan Kebudayaan Kota Kendari</strong>.
              Portal sekolah baru dapat dijalankan setelah{" "}
              <strong>diaktivasi oleh Admin Dinas</strong>.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <Link
              href="/sekolah"
              className="text-xs font-bold text-slate-500 hover:text-[#0F2C59] flex items-center gap-1"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Sudah terdaftar dan aktif? Masuk Gerbang Sekolah</span>
            </Link>

            <button
              type="submit"
              disabled={submitting || Boolean(existingDuplicate)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#0F2C59] hover:bg-[#1E40AF] disabled:opacity-50 text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition"
            >
              <Send className="w-4 h-4 text-[#F59E0B]" />
              <span>
                {submitting
                  ? "Mendaftarkan Sekolah..."
                  : "Daftarkan Sekolah Sekarang"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
