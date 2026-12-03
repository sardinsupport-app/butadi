export type StatusPejabat = "Tersedia" | "Rapat" | "Dinas Luar";

export type RoleUser = "superadmin" | "resepsionis" | "admin_bidang" | "kadis";

export type KategoriTamu = "Guru/Kepsek" | "Umum" | "Instansi";

export type StatusKunjungan =
  | "Menunggu"
  | "Dilayani"
  | "Disposisi"
  | "Selesai"
  | "Batal";

export interface Bidang {
  id: string;
  nama_bidang: string;
  kepala_bidang: string;
  nip_pejabat?: string;
  lokasi_ruangan: string;
  status_pejabat: StatusPejabat;
  created_at?: string;
}

export interface UserAccount {
  id: string;
  nama: string;
  nip: string;
  role: RoleUser;
  bidang_id: string | null;
}

export interface Kunjungan {
  id: string;
  kode_tiket: string;
  tanggal: string; // YYYY-MM-DD
  waktu_masuk: string; // ISO timestamp
  waktu_keluar: string | null;
  nik_nip: string;
  nama_tamu: string;
  instansi_asal: string;
  kategori_tamu: KategoriTamu;
  no_wa: string;
  bidang_id: string;
  keperluan: string;
  foto_url: string | null;
  status: StatusKunjungan;
  catatan_disposisi_kadis: string | null;
  created_at?: string;
}

export interface SkmResponse {
  id: string;
  kunjungan_id: string | null;
  bidang_id: string;
  u1_persyaratan: number;
  u2_prosedur: number;
  u3_waktu: number;
  u4_biaya: number;
  u5_produk: number;
  u6_kompetensi: number;
  u7_perilaku: number;
  u8_sarpras: number;
  u9_pengaduan: number;
  saran_masukan: string | null;
  created_at: string;
}

export interface UnsurMetadata {
  key: keyof Pick<
    SkmResponse,
    | "u1_persyaratan"
    | "u2_prosedur"
    | "u3_waktu"
    | "u4_biaya"
    | "u5_produk"
    | "u6_kompetensi"
    | "u7_perilaku"
    | "u8_sarpras"
    | "u9_pengaduan"
  >;
  kode: string;
  nama: string;
  pertanyaan: string;
  opsi: { nilai: number; label: string }[];
}

// ============================================================================
// TIPE DATA EKOSISTEM BUKU TAMU SEKOLAH SE-KOTA KENDARI
// ============================================================================

export type JenjangSekolah = "TK/PAUD" | "SD" | "SMP";

export type KategoriTamuSekolah =
  | "Orang Tua / Wali"
  | "Pengawas / Dikbud"
  | "Instansi / Mitra"
  | "Umum";

export type StatusKunjunganSekolah =
  | "Menunggu"
  | "Dilayani"
  | "Selesai"
  | "Batal";

export interface Sekolah {
  id: string;
  npsn: string;
  nama_sekolah: string;
  jenjang: JenjangSekolah;
  kecamatan: string;
  alamat: string;
  kepala_sekolah: string;
  nip_kepsek?: string;
  no_wa_sekolah?: string;
  passcode: string;
  status_kepsek: StatusPejabat;
  unit_layanan: string[];
  aktif: boolean;
  created_at?: string;
}

export interface KunjunganSekolah {
  id: string;
  sekolah_id: string;
  kode_tiket: string;
  tanggal: string; // YYYY-MM-DD
  waktu_masuk: string; // ISO timestamp
  waktu_keluar: string | null;
  nik_nip: string;
  nama_tamu: string;
  instansi_asal: string;
  kategori_tamu: KategoriTamuSekolah;
  no_wa: string;
  tujuan_unit: string;
  keperluan: string;
  foto_url: string | null;
  status: StatusKunjunganSekolah;
  catatan_sekolah: string | null;
  nilai_kepuasan: number | null;
  saran_masukan: string | null;
  created_at?: string;
}



export type StatusMasukanSekolah = "Baru" | "Ditindaklanjuti";

export type PeranPengirimMasukan =
  | "Orang Tua / Wali"
  | "Tamu Umum"
  | "Alumni / Masyarakat"
  | "Pengawas / Instansi";

export interface MasukanSekolah {
  id: string;
  sekolah_id: string;
  nama_pengirim: string;
  peran_pengirim: PeranPengirimMasukan | string;
  jenis_pelayanan: string;
  rating: number;
  kritik_saran: string;
  status_tindak_lanjut: StatusMasukanSekolah;
  created_at: string;
}
