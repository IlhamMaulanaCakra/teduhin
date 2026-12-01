import React from "react";
import { PersonaConfig, SubscriptionTier } from "../types";
import { getTierPlan, formatRupiah } from "../data/tiers";
import { ACCENT_STYLES } from "./PersonaAccent";
import { Lock, Sparkles, ArrowRight, CheckCircle2, MessageSquareQuote } from "lucide-react";

interface PersonaPaywallViewProps {
  persona: PersonaConfig;
  onUpgradeClick: (targetTier: SubscriptionTier) => void;
  onViewAllPlans: () => void;
}

export default function PersonaPaywallView({
  persona,
  onUpgradeClick,
  onViewAllPlans,
}: PersonaPaywallViewProps) {
  const accent = ACCENT_STYLES[persona.accent];
  const requiredPlan = getTierPlan(persona.requiredTier);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8 flex items-center justify-center">
      <div className="max-w-2xl w-full space-y-6">
        {/* Main Locked Card */}
        <div className="relative rounded-3xl overflow-hidden bg-white dark:bg-[#141724] border border-slate-200/80 dark:border-slate-800 shadow-2xl shadow-indigo-950/10">
          {/* Top Gradient Banner */}
          <div className={`h-24 bg-gradient-to-r ${accent.gradient} relative`}>
            <div className="absolute inset-0 bg-black/15" />
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/50 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/15">
              <Lock className="w-3.5 h-3.5" />
              <span>Eksklusif Paket {requiredPlan.name}</span>
            </div>
          </div>

          <div className="px-6 sm:px-8 pb-8">
            {/* Avatar & Name */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 mb-5 relative z-10">
              <div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center text-4xl shadow-xl ring-4 ring-white dark:ring-[#141724]`}
              >
                {persona.avatarEmoji}
              </div>
              <div className="pb-1">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {persona.name}
                </h2>
                <p className={`text-sm font-semibold ${accent.text}`}>{persona.title}</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {persona.description}
            </p>

            {/* Specialties */}
            <div className="flex flex-wrap gap-2 mb-6">
              {persona.specialties.map((spec) => (
                <span
                  key={spec}
                  className={`text-xs font-semibold px-3 py-1 rounded-full border ${accent.badge}`}
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Interactive Sample Preview */}
            <div className="rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-[#0d0f18] border border-slate-200/80 dark:border-slate-800/80 mb-6">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                <MessageSquareQuote className="w-3.5 h-3.5" />
                <span>Pratinjau Gaya Bicara {persona.name}</span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 bg-slate-200/90 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                    “{persona.samplePreview.userPrompt}”
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-lg bg-gradient-to-br ${accent.gradient} flex items-center justify-center text-sm shrink-0 mt-0.5`}
                  >
                    {persona.avatarEmoji}
                  </div>
                  <div className="max-w-[88%] rounded-2xl rounded-tl-sm px-4 py-3 bg-white dark:bg-[#171b2b] border border-slate-200/80 dark:border-slate-700/70 text-slate-700 dark:text-slate-200 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                    {persona.samplePreview.botReply}
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits summary */}
            <div className="grid sm:grid-cols-2 gap-2.5 mb-6 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  {requiredPlan.dailyQuota === null
                    ? "Pesan AI tanpa batas (Unlimited)"
                    : `Hingga ${requiredPlan.dailyQuota} pesan AI per hari`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Akses {requiredPlan.unlockedPersonaIds.length} Sahabat AI sekaligus</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => onUpgradeClick(persona.requiredTier)}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-bold text-sm text-white bg-gradient-to-r ${accent.gradient} hover:opacity-95 shadow-lg transition-all cursor-pointer active:scale-[0.99]`}
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  Buka {persona.name} — {formatRupiah(requiredPlan.monthlyPrice)}/bln
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onViewAllPlans}
                className="py-3.5 px-5 rounded-xl font-bold text-sm text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Bandingkan Paket
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
