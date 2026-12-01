import React from "react";
import {
  ShieldAlert,
  BookOpen,
  HeartHandshake,
  Lock,
  Sparkles,
  Phone,
  CheckCircle2,
  X,
} from "lucide-react";

interface GuidelinesDisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateHotlines?: () => void;
  requireAcknowledgement?: boolean;
}

export default function GuidelinesDisclaimerModal({
  isOpen,
  onClose,
  onNavigateHotlines,
  requireAcknowledgement = false,
}: GuidelinesDisclaimerModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md">
      <div className="w-full max-w-xl rounded-3xl bg-white dark:bg-[#141724] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-600/15 via-purple-600/10 to-rose-500/10 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                Panduan & Disclaimer Teduhin
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Mohon baca sejenak sebelum memulai percakapan
              </p>
            </div>
          </div>
          {!requireAcknowledgement && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Tutup panduan"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Mandatory Disclaimer Highlight */}
          <div className="rounded-2xl p-4 bg-rose-500/10 border border-rose-500/30 space-y-2">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-extrabold text-sm">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Disclaimer Penting: Hanya Sebagai Teman Curhat AI</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
              Seluruh karakter chatbot di <strong>Teduhin</strong> dirancang murni sebagai{" "}
              <strong>teman curhat dan pendamping refleksi berbasis AI</strong>. Teduhin{" "}
              <strong>BUKAN</strong> psikolog klinis, psikiater, dokter, layanan diagnosis medis,
              maupun pengganti terapi profesional.
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
              Jika kamu sedang mengalami krisis berat, dorongan menyakiti diri, atau kondisi darurat,
              segera hubungi <strong>SEJIWA 119 (Ekstensi 8)</strong> atau tenaga profesional
              berlisensi.
            </p>
          </div>

          {/* Usage Guide */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Panduan Menggunakan Teduhin
            </h3>

            <div className="grid gap-2.5">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#0d0f18] border border-slate-200/70 dark:border-slate-800">
                <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white block mb-0.5">
                    Pilih Sahabat AI Sesuai Kebutuhanmu
                  </strong>
                  Gunakan <strong>Nara</strong> & <strong>Bima</strong> gratis setiap hari, atau buka karakter spesialis CBT, Mindfulness, Anti-Burnout, dan
                  Stoik di paket Plus/Pro.
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#0d0f18] border border-slate-200/70 dark:border-slate-800">
                <HeartHandshake className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white block mb-0.5">
                    Memori Lintas Sesi & Kuota Wajar (FUP)
                  </strong>
                  Riwayat curhat dan ringkasan konteks disimpan lokal di perangkatmu agar AI bisa
                  memahami ceritamu lintas sesi. Kamu bisa menghapus memori kapan saja di menu
                  Pengaturan.
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#0d0f18] border border-slate-200/70 dark:border-slate-800">
                <Lock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white block mb-0.5">
                    Jaga Kerahasiaan Data Sensitif
                  </strong>
                  Hindari menuliskan data identitas sensitif seperti NIK, alamat rumah lengkap,
                  nomor rekening, atau kata sandi di dalam ruang obrolan.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-[#0d0f18] border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          {onNavigateHotlines && (
            <button
              onClick={() => {
                onClose();
                onNavigateHotlines();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Lihat Kontak Darurat</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Saya Mengerti & Lanjutkan</span>
          </button>
        </div>
      </div>
    </div>
  );
}
