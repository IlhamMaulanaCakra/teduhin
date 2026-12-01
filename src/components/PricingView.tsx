import React, { useState } from "react";
import { TIER_PLANS, QUOTA_PACKS, formatRupiah } from "../data/tiers";
import { PERSONAS } from "../data/personas";
import { useSubscription } from "../utils/SubscriptionContext";
import { QuotaPack, SubscriptionTier } from "../types";
import {
  Check,
  Crown,
  Sparkles,
  Zap,
  RotateCcw,
  FlaskConical,
  Infinity as InfinityIcon,
} from "lucide-react";

interface PricingViewProps {
  onSelectTierCheckout: (tier: SubscriptionTier, cycle: "monthly" | "yearly") => void;
  onSelectPackCheckout: (pack: QuotaPack) => void;
}

export default function PricingView({
  onSelectTierCheckout,
  onSelectPackCheckout,
}: PricingViewProps) {
  const {
    tier: currentTier,
    dailyLimit,
    monthlyFupLimit,
    usedThisMonth,
    remainingDaily,
    bonusCredits,
    upgradeTier,
    resetDemoQuota,
    exhaustDemoQuota,
  } = useSubscription();

  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
      <div className="max-w-5xl mx-auto space-y-10 pb-12">
        {/* Hero Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 text-xs font-bold border border-indigo-500/25">
            <Crown className="w-3.5 h-3.5" />
            <span>Paket Langganan & Kuota Teduhin</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Pilih Pendampingan yang Pas untuk Ritme Batinmu
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Mulai gratis bersama Nara & Bima, atau buka karakter spesialis CBT, Mindfulness,
            Anti-Burnout, dan Filsafat Stoik dengan kuota pesan lebih lapang.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-2 flex items-center justify-center">
            <div className="inline-flex items-center p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 border border-slate-300/60 dark:border-slate-700/70">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                Bulanan
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  billingCycle === "yearly"
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                <span>Tahunan</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  Hemat 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Subscription Tier Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {TIER_PLANS.map((plan) => {
            const isCurrent = currentTier === plan.id;
            const displayPrice =
              billingCycle === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
            const unlockedPersonas = PERSONAS.filter((p) =>
              plan.unlockedPersonaIds.includes(p.id)
            );

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all border ${
                  plan.highlight
                    ? "bg-gradient-to-b from-indigo-500/10 via-white to-white dark:from-indigo-500/15 dark:via-[#141724] dark:to-[#141724] border-indigo-500/50 shadow-xl shadow-indigo-500/10"
                    : "bg-white dark:bg-[#141724] border-slate-200/90 dark:border-slate-800 shadow-sm"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3 right-5 px-3 py-1 rounded-full text-[11px] font-extrabold shadow-sm ${
                      plan.highlight
                        ? "bg-indigo-600 text-white"
                        : "bg-amber-500 text-slate-950"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 min-h-[32px]">
                    {plan.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mt-5 pb-5 border-b border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                        {formatRupiah(displayPrice)}
                      </span>
                      {displayPrice > 0 && (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          / bulan
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex flex-col gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-300">
                      <div className="inline-flex items-center gap-1.5">
                        {plan.dailyQuota === null ? (
                          <>
                            <InfinityIcon className="w-4 h-4" />
                            <span>Unlimited Harian (FUP {plan.monthlyFupLimit.toLocaleString("id-ID")}/bln)</span>
                          </>
                        ) : (
                          <>
                            <Zap className="w-3.5 h-3.5 text-amber-500" />
                            <span>
                              {plan.dailyQuota} pesan/hari (FUP {plan.monthlyFupLimit.toLocaleString("id-ID")}/bln)
                            </span>
                          </>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Engine: {plan.aiModelLabel}
                      </span>
                    </div>
                  </div>

                  {/* Unlocked Personas Preview */}
                  <div className="py-4 border-b border-slate-200/70 dark:border-slate-800">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                      Sahabat AI Terbuka ({unlockedPersonas.length}/6)
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {unlockedPersonas.map((p) => (
                        <span
                          key={p.id}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200"
                        >
                          <span>{p.avatarEmoji}</span>
                          <span>{p.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="py-4 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                      >
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <div className="pt-2">
                  {isCurrent ? (
                    <button
                      disabled
                      className="w-full py-3 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 cursor-default"
                    >
                      ✓ Paket Aktif Saat Ini
                    </button>
                  ) : plan.id === "free" ? (
                    <button
                      onClick={() => upgradeTier("free")}
                      className="w-full py-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      Beralih ke Paket Gratis
                    </button>
                  ) : (
                    <button
                      onClick={() => onSelectTierCheckout(plan.id, billingCycle)}
                      className={`w-full py-3 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md ${
                        plan.highlight
                          ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500"
                          : "bg-slate-900 dark:bg-amber-500 dark:text-slate-950 hover:opacity-90"
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Pilih {plan.name}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Top-Up Quota Packs */}
        <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#141724] border border-slate-200/90 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                <span>Top-Up Kuota Pesan Instan</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Butuh pesan ekstra tanpa berlangganan bulanan? Kuota top-up tidak akan hangus
                tiap hari.
              </p>
            </div>
            <div className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/20 self-start">
              Kredit Bonus Saat Ini: {bonusCredits} pesan
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {QUOTA_PACKS.map((pack) => (
              <div
                key={pack.id}
                className="relative rounded-2xl p-4 bg-slate-50 dark:bg-[#0d0f18] border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-4"
              >
                {pack.badge && (
                  <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white">
                    {pack.badge}
                  </span>
                )}
                <div>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {pack.name}
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    +{pack.messages}{" "}
                    <span className="text-xs font-semibold text-slate-500">pesan</span>
                  </p>
                </div>

                <button
                  onClick={() => onSelectPackCheckout(pack)}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
                >
                  Beli {formatRupiah(pack.price)}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Demo Sandbox Controls for Testing Paywall & Quota */}
        <div className="rounded-2xl p-4 sm:p-5 bg-slate-100/80 dark:bg-slate-900/70 border border-dashed border-slate-300 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <FlaskConical className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-300">
              <p className="font-bold text-slate-800 dark:text-slate-100">
                Panel Simulasi Pengujian Monetisasi
              </p>
              <p className="text-[11px] opacity-80">
                Status saat ini:{" "}
                <strong>
                  {dailyLimit === null
                    ? `Unlimited harian • FUP ${usedThisMonth}/${monthlyFupLimit}`
                    : `${remainingDaily}/${dailyLimit} harian • FUP ${usedThisMonth}/${monthlyFupLimit} + ${bonusCredits} bonus`}
                </strong>
                . Uji tampilan paywall kuota/FUP habis atau reset kuota dengan cepat.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={exhaustDemoQuota}
              className="px-3 py-2 rounded-xl text-xs font-bold bg-rose-500/15 text-rose-600 dark:text-rose-300 hover:bg-rose-500/25 transition-colors cursor-pointer"
            >
              Simulasi Kuota/FUP Habis
            </button>
            <button
              onClick={resetDemoQuota}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Kuota</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
