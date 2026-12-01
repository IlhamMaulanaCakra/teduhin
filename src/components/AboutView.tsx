import React, { useState } from "react";
import {
  Building2,
  Stethoscope,
  Mail,
  Phone,
  Globe,
  CheckCircle2,
  Send,
  HeartHandshake,
  Award,
  Users,
} from "lucide-react";

interface AboutViewProps {
  onShowToast?: (msg: string) => void;
}

export default function AboutView({ onShowToast }: AboutViewProps) {
  const [partnerForm, setPartnerForm] = useState({
    orgName: "",
    orgType: "Komunitas",
    contact: "",
    notes: "",
  });

  const [psychForm, setPsychForm] = useState({
    fullName: "",
    sippNumber: "",
    domicile: "",
    contactLink: "",
  });

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerForm.orgName.trim() || !partnerForm.contact.trim()) return;
    onShowToast?.(
      `Terima kasih! Pengajuan kerja sama dari ${partnerForm.orgName} telah dicatat.`
    );
    setPartnerForm({ orgName: "", orgType: "Komunitas", contact: "", notes: "" });
  };

  const handlePsychSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!psychForm.fullName.trim() || !psychForm.sippNumber.trim()) return;
    onShowToast?.(
      `Pendaftaran mitra psikolog atas nama ${psychForm.fullName} berhasil dikirim untuk verifikasi.`
    );
    setPsychForm({ fullName: "", sippNumber: "", domicile: "", contactLink: "" });
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
      <div className="max-w-4xl mx-auto space-y-8 pb-12">
        {/* Hero About Section */}
        <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-indigo-600/15 via-purple-600/10 to-white dark:to-[#141724] border border-indigo-500/25 shadow-sm">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 text-xs font-bold mb-3">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Tentang Teduhin</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Membangun Ruang Aman Digital yang Bertanggung Jawab
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
            <strong>Teduhin</strong> hadir sebagai langkah pertama bagi siapa saja yang butuh
            ruang bercerita tanpa penghakiman. Kami percaya teknologi AI hanya berperan sebagai{" "}
            <em>pendamping awal</em>—sedangkan pemulihan mendalam tetap membutuhkan ekosistem
            manusia: komunitas yang suportif, lembaga pendidikan/kerja yang peduli, serta psikolog
            klinis bersertifikat.
          </p>

          {/* Official Contact Cards */}
          <div className="grid sm:grid-cols-3 gap-3 mt-6">
            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-[#0d0f18]/80 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase text-slate-400">Email Kemitraan</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                  kemitraan@teduhin.id
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-[#0d0f18]/80 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase text-slate-400">WhatsApp Admin</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                  +62 812-3456-7890
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-[#0d0f18]/80 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase text-slate-400">Sosial & Web</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                  @teduhin.id • teduhin.id
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Partnership Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* 1. Instansi, Lembaga & Komunitas */}
          <div className="rounded-3xl p-6 bg-white dark:bg-[#141724] border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Kerja Sama Instansi, Lembaga & Komunitas
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Kami membuka kolaborasi bagi <strong>universitas/BEM</strong>,{" "}
                <strong>perusahaan (program kesejahteraan karyawan)</strong>,{" "}
                <strong>komunitas kesehatan mental</strong>, dan <strong>lembaga sosial</strong>{" "}
                untuk akses paket kolektif, kampanye edukasi, maupun integrasi layanan.
              </p>

              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
                <li className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Lisensi akses Teduh Plus/Pro untuk anggota & mahasiswa</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Kolaborasi webinar, riset, & kampanye kesehatan mental</span>
                </li>
              </ul>
            </div>

            <form onSubmit={handlePartnerSubmit} className="space-y-3 pt-2 border-t border-slate-200/70 dark:border-slate-800">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Ajukan Kolaborasi
              </p>
              <input
                type="text"
                required
                value={partnerForm.orgName}
                onChange={(e) => setPartnerForm({ ...partnerForm, orgName: e.target.value })}
                placeholder="Nama Instansi / Lembaga / Komunitas"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#0d0f18] border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={partnerForm.orgType}
                  onChange={(e) => setPartnerForm({ ...partnerForm, orgType: e.target.value })}
                  className="px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#0d0f18] border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Komunitas">Komunitas</option>
                  <option value="Kampus / Sekolah">Kampus / Sekolah</option>
                  <option value="Perusahaan">Perusahaan</option>
                  <option value="Lembaga / NGO">Lembaga / NGO</option>
                </select>
                <input
                  type="text"
                  required
                  value={partnerForm.contact}
                  onChange={(e) => setPartnerForm({ ...partnerForm, contact: e.target.value })}
                  placeholder="Email / WhatsApp PIC"
                  className="px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#0d0f18] border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <textarea
                rows={2}
                value={partnerForm.notes}
                onChange={(e) => setPartnerForm({ ...partnerForm, notes: e.target.value })}
                placeholder="Ceritakan singkat bentuk kerja sama yang diinginkan..."
                className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0d0f18] border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 resize-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim Pengajuan Kerja Sama</span>
              </button>
            </form>
          </div>

          {/* 2. Psikolog Bersertifikat untuk Daftar Hotline */}
          <div className="rounded-3xl p-6 bg-white dark:bg-[#141724] border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Mitra Psikolog Bersertifikat (Daftar Hotline)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Anda seorang <strong>Psikolog Klinis / Konselor Profesional berlisensi</strong>?
                Bergabunglah bersama jaringan rujukan Teduhin agar layanan praktik atau biro
                psikologi Anda tercantum di halaman{" "}
                <strong>Kontak Darurat & Konseling</strong> kami.
              </p>

              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
                <li className="flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Wajib memiliki STR / SIPP aktif atau terverifikasi HIMPSI</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Terhubung langsung dengan pengguna yang butuh bantuan manusia</span>
                </li>
              </ul>
            </div>

            <form onSubmit={handlePsychSubmit} className="space-y-3 pt-2 border-t border-slate-200/70 dark:border-slate-800">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Daftar ke Direktori Hotline Teduhin
              </p>
              <input
                type="text"
                required
                value={psychForm.fullName}
                onChange={(e) => setPsychForm({ ...psychForm, fullName: e.target.value })}
                placeholder="Nama Lengkap & Gelar (misal: Nadia Putri, M.Psi., Psikolog)"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#0d0f18] border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={psychForm.sippNumber}
                  onChange={(e) => setPsychForm({ ...psychForm, sippNumber: e.target.value })}
                  placeholder="No. SIPP / STR Aktif"
                  className="px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#0d0f18] border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500"
                />
                <input
                  type="text"
                  value={psychForm.domicile}
                  onChange={(e) => setPsychForm({ ...psychForm, domicile: e.target.value })}
                  placeholder="Kota / Online"
                  className="px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#0d0f18] border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <input
                type="text"
                required
                value={psychForm.contactLink}
                onChange={(e) => setPsychForm({ ...psychForm, contactLink: e.target.value })}
                placeholder="WhatsApp Praktik / Link Jadwal Konseling"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-[#0d0f18] border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Daftar Mitra Psikolog</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
