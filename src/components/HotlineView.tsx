import React, { useState } from "react";
import { Phone, Globe, Search, ShieldAlert, ExternalLink, HeartHandshake } from "lucide-react";

const HOTLINES = [
  {
    id: "sejiwa",
    name: "Layanan SEJIWA (Kemenkes & HIMPSI)",
    contact: "119 (Tekan Ekstensi 8)",
    description:
      "Layanan tanggap darurat psikologis resmi Kementerian Kesehatan RI & HIMPSI. Gratis, bebas pulsa, aktif 24 jam seluruh Indonesia.",
    tags: ["darurat", "gratis", "24 jam", "resmi"],
  },
  {
    id: "pulih",
    name: "Yayasan Pulih",
    contact: "+62 811-8436-633 (WhatsApp)",
    web: "https://yayasanpulih.org",
    description:
      "Lembaga konseling tepercaya untuk pemulihan trauma psikologis dan dukungan kesehatan mental dengan biaya bersubsidi.",
    tags: ["konseling", "trauma", "whatsapp"],
  },
  {
    id: "intothelight",
    name: "Into The Light Indonesia",
    web: "https://www.intothelightid.org",
    description:
      "Komunitas pencegahan bunuh diri dan edukasi kesehatan mental dengan direktori rujukan psikolog serta rumah sakit se-Indonesia.",
    tags: ["rujukan", "pencegahan", "komunitas"],
  },
  {
    id: "himpsi",
    name: "HIMPSI (Himpunan Psikologi Indonesia)",
    web: "https://himpsi.or.id",
    description:
      "Direktori resmi psikolog klinis berizin di seluruh provinsi di Indonesia untuk konsultasi tatap muka maupun daring.",
    tags: ["psikolog", "resmi", "klinis"],
  },
  {
    id: "bpjs",
    name: "Poli Jiwa Puskesmas (BPJS Kesehatan)",
    contact: "Faskes Tingkat 1 Terdekat",
    description:
      "Layanan konseling psikolog dan rujukan psikiater gratis bagi peserta aktif JKN-KIS / BPJS melalui Puskesmas setempat.",
    tags: ["gratis", "bpjs", "tatap muka"],
  },
  {
    id: "riliv",
    name: "Riliv & Ibunda.id",
    web: "https://riliv.co",
    description:
      "Platform konseling daring berlisensi bersama psikolog profesional yang fleksibel melalui chat maupun panggilan video.",
    tags: ["konseling online", "psikolog"],
  },
];

export default function HotlineView() {
  const [query, setQuery] = useState("");

  const filtered = HOTLINES.filter((h) => {
    const q = query.toLowerCase();
    return (
      h.name.toLowerCase().includes(q) ||
      h.description.toLowerCase().includes(q) ||
      h.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
      <div className="max-w-4xl mx-auto space-y-6 pb-10">
        {/* Emergency Banner */}
        <div className="rounded-3xl p-6 bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-xl shadow-rose-600/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-xl sm:text-2xl font-extrabold">
                Kontak Darurat & Layanan Profesional
              </h1>
              <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">
                Akses direktori ini selalu gratis tanpa batas kuota. Jika kamu atau orang
                terdekatmu berada dalam bahaya segera, hubungi <strong>119 (Ext 8)</strong> atau
                datangi IGD rumah sakit terdekat.
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari layanan (misal: gratis, bpjs, trauma, psikolog)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-[#141724] border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl p-5 bg-white dark:bg-[#141724] border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between gap-4 hover:border-indigo-500/40 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-rose-500 shrink-0" />
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                {item.contact && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 px-3 py-1.5 rounded-xl">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{item.contact}</span>
                  </span>
                )}
                {item.web && (
                  <a
                    href={item.web}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-1.5 rounded-xl transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Kunjungi Situs</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
