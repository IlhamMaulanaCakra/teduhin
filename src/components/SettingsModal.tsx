import React from "react";
import { useSettings } from "../utils/SettingsContext";
import { X, Sun, Moon, Monitor, Shield, Volume2, Filter, Sparkles, Type, Trash2 } from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearMemory?: () => void;
}

export default function SettingsModal({ isOpen, onClose, onClearMemory }: SettingsModalProps) {
  const { settings, updateSetting } = useSettings();

  if (!isOpen) return null;

  const ToggleRow = ({
    icon: Icon,
    label,
    desc,
    checked,
    onChange,
  }: {
    icon: React.ElementType;
    label: string;
    desc: string;
    checked: boolean;
    onChange: (val: boolean) => void;
  }) => (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-200/70 dark:border-slate-800/80 last:border-0">
      <div className="flex items-start gap-3">
        <Icon className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{label}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{desc}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
          checked ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-700"
        }`}
      >
        <div
          className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#141724] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Pengaturan & Privasi
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Theme Switcher */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Tampilan Tema
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "dark", label: "Gelap", icon: Moon },
                  { id: "light", label: "Terang", icon: Sun },
                  { id: "system", label: "Sistem", icon: Monitor },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => updateSetting("theme", id)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    settings.theme === id
                      ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/40"
                      : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div>
            <ToggleRow
              icon={Sparkles}
              label="Tampilkan Analisis Emosi"
              desc="Menampilkan tag emosi SVM pada pesanmu (Paket Plus/Pro)."
              checked={settings.showEmotionInsights}
              onChange={(v) => updateSetting("showEmotionInsights", v)}
            />
            <ToggleRow
              icon={Filter}
              label="Filter Kata Kasar"
              desc="Menyensor otomatis kata kasar agar ruang curhat tetap nyaman."
              checked={settings.profanityFilter}
              onChange={(v) => updateSetting("profanityFilter", v)}
            />
            <ToggleRow
              icon={Volume2}
              label="Efek Suara Lembut"
              desc="Bunyi notifikasi halus saat sahabat AI membalas pesan."
              checked={settings.soundEffects}
              onChange={(v) => updateSetting("soundEffects", v)}
            />
            <ToggleRow
              icon={Type}
              label="Ukuran Teks Lebih Besar"
              desc="Memperbesar huruf untuk kenyamanan membaca."
              checked={settings.largeText}
              onChange={(v) => updateSetting("largeText", v)}
            />
          </div>

          {/* Privacy & Memory Controls */}
          <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-3">
            <div className="flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Privasi & Memori Lintas Sesi:</strong> Riwayat curhat dan memori konteks
                disimpan lokal di browser perangkatmu agar sahabat AI dapat mengingat konteks
                sebelumnya.
              </p>
            </div>
            {onClearMemory && (
              <button
                type="button"
                onClick={onClearMemory}
                className="w-full py-2 px-3 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Semua Memori Lintas Sesi & Riwayat Chat</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
