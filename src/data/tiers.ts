import { QuotaPack, TierPlan } from "../types";

export const TIER_PLANS: TierPlan[] = [
  {
    id: "free",
    name: "Benih",
    subtitle: "Untuk mulai merawat kesehatan batin harian",
    aiModelLabel: "Gemini 2.5 Flash Lite",
    monthlyPrice: 0,
    yearlyPrice: 0,
    dailyQuota: 10,
    monthlyFupLimit: 300,
    unlockedPersonaIds: ["nara", "bima"],
    features: [
      "Model AI: Gemini 2.5 Flash Lite",
      "10 pesan AI per hari (FUP 300 pesan/bulan)",
      "Akses 2 Sahabat AI: Nara & Bima",
      "Memori lintas sesi tersimpan lokal",
      "Deteksi krisis darurat 24 jam (bebas kuota)",
    ],
  },
  {
    id: "plus",
    name: "Teduh Plus",
    subtitle: "Pendampingan terstruktur dengan CBT & Mindfulness",
    aiModelLabel: "Gemini 3.5 Flash Lite",
    monthlyPrice: 49000,
    yearlyPrice: 39000,
    dailyQuota: 100,
    monthlyFupLimit: 1500,
    badge: "Paling Populer",
    highlight: true,
    unlockedPersonaIds: ["nara", "bima", "aruna", "senja"],
    features: [
      "Model AI: Gemini 3.5 Flash Lite (Lebih Empatik & Cepat)",
      "100 pesan AI per hari (FUP 1.500 pesan/bulan)",
      "Buka 4 Sahabat AI (+ Dr. Aruna CBT & Senja Mindfulness)",
      "Memori lintas sesi & Analisis Emosi SVM real-time",
      "Prioritas kecepatan respons server",
    ],
  },
  {
    id: "pro",
    name: "Lentera Pro",
    subtitle: "Akses penuh ke semua karakter & refleksi mendalam",
    aiModelLabel: "Gemini 3.5 Flash Lite",
    monthlyPrice: 119000,
    yearlyPrice: 95000,
    dailyQuota: null,
    monthlyFupLimit: 2000,
    badge: "Akses Penuh",
    unlockedPersonaIds: ["nara", "bima", "aruna", "senja", "raka", "kala"],
    features: [
      "Model AI: Gemini 3.5 Flash Lite (Mode Sesi Mendalam)",
      "Pesan harian Unlimited (FUP 2.000 pesan/bulan)",
      "Buka Semua 6 Sahabat AI (+ Raka Anti-Burnout & Kala Stoik)",
      "Memori lintas sesi lengkap & Analisis Emosi SVM",
      "Ekspor ringkasan sesi curhat ke Markdown (.md)",
    ],
  },
];

export const QUOTA_PACKS: QuotaPack[] = [
  {
    id: "pack-25",
    name: "Paket Lega",
    messages: 25,
    price: 15000,
  },
  {
    id: "pack-75",
    name: "Paket Tenang",
    messages: 75,
    price: 35000,
    badge: "Hemat 22%",
  },
  {
    id: "pack-200",
    name: "Paket Lapang",
    messages: 200,
    price: 75000,
    badge: "Terbaik",
  },
];

export function getTierPlan(tierId: string): TierPlan {
  return TIER_PLANS.find((t) => t.id === tierId) || TIER_PLANS[0];
}

export function formatRupiah(amount: number): string {
  if (amount === 0) return "Gratis";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
