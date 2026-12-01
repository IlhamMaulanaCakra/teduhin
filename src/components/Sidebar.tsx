import React from "react";
import { PERSONAS } from "../data/personas";
import { getTierPlan } from "../data/tiers";
import { useSubscription } from "../utils/SubscriptionContext";
import { ACCENT_STYLES, TIER_BADGE_STYLES } from "./PersonaAccent";
import {
  Crown,
  Lock,
  Phone,
  Settings,
  X,
  Zap,
  Infinity as InfinityIcon,
  BookOpen,
  Info,
} from "lucide-react";

export type ActiveView = "chat" | "pricing" | "hotlines" | "about";

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  selectedPersonaId: string;
  onSelectPersona: (id: string) => void;
  onOpenSettings: () => void;
  onOpenGuidelines: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({
  activeView,
  setActiveView,
  selectedPersonaId,
  onSelectPersona,
  onOpenSettings,
  onOpenGuidelines,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const {
    tier,
    dailyLimit,
    monthlyFupLimit,
    usedThisMonth,
    remainingDaily,
    bonusCredits,
    totalAvailable,
    canAccessPersona,
  } = useSubscription();

  const currentPlan = getTierPlan(tier);
  const quotaPercent =
    dailyLimit === null
      ? 100
      : Math.min(100, Math.round(((remainingDaily ?? 0) / dailyLimit) * 100));

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white/95 dark:bg-[#11131c]/95 backdrop-blur-xl border-r border-slate-200/80 dark:border-slate-800/80">
      {/* Brand Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800/70">
        <button
          onClick={() => {
            setActiveView("chat");
            onCloseMobile();
          }}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-amber-400 p-[1px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full rounded-[15px] bg-slate-950/90 flex items-center justify-center text-lg">
              ✨
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                Teduhin
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                AI
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Ruang Aman & Sahabat Jiwa
            </p>
          </div>
        </button>

        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Tutup menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Quota & Subscription Status Card */}
      <div className="p-4">
        <div className="rounded-2xl p-3.5 bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-900 dark:to-[#181b29] border border-slate-200/90 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Crown
                className={`w-4 h-4 ${
                  tier === "pro"
                    ? "text-amber-500"
                    : tier === "plus"
                    ? "text-indigo-500"
                    : "text-slate-400"
                }`}
              />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                Paket {currentPlan.name}
              </span>
            </div>
            {tier !== "pro" && (
              <button
                onClick={() => {
                  setActiveView("pricing");
                  onCloseMobile();
                }}
                className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
              >
                Upgrade
              </button>
            )}
          </div>

          {/* Quota Progress */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-500 dark:text-slate-400">Kuota Pesan</span>
              {dailyLimit === null ? (
                <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <InfinityIcon className="w-3.5 h-3.5" /> Unlimited
                </span>
              ) : (
                <span
                  className={`font-bold ${
                    (totalAvailable ?? 0) <= 2
                      ? "text-rose-500"
                      : "text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {remainingDaily}/{dailyLimit} harian
                  {bonusCredits > 0 ? ` (+${bonusCredits})` : ""}
                </span>
              )}
            </div>

            <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  dailyLimit === null
                    ? "bg-gradient-to-r from-emerald-400 to-teal-500"
                    : quotaPercent <= 20
                    ? "bg-rose-500"
                    : "bg-gradient-to-r from-indigo-500 to-purple-500"
                }`}
                style={{ width: `${quotaPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 pt-0.5">
              <span>{currentPlan.aiModelLabel}</span>
              <span>
                FUP {usedThisMonth}/{monthlyFupLimit}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Personas Roster */}
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        <div className="px-2 mb-2 flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Sahabat AI ({PERSONAS.length})
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">
            {PERSONAS.filter((p) => canAccessPersona(p.requiredTier)).length} Terbuka
          </span>
        </div>

        <div className="space-y-1.5">
          {PERSONAS.map((persona) => {
            const unlocked = canAccessPersona(persona.requiredTier);
            const isSelected = activeView === "chat" && selectedPersonaId === persona.id;
            const accent = ACCENT_STYLES[persona.accent];
            const tierBadge = TIER_BADGE_STYLES[persona.requiredTier];

            return (
              <button
                key={persona.id}
                onClick={() => {
                  onSelectPersona(persona.id);
                  setActiveView("chat");
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                  isSelected
                    ? `${accent.bgSoft} ${accent.border} shadow-sm`
                    : "border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
                }`}
              >
                <div
                  className={`relative w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 bg-gradient-to-br ${accent.gradient} shadow-sm ${
                    !unlocked ? "opacity-65 grayscale-[30%]" : ""
                  }`}
                >
                  <span>{persona.avatarEmoji}</span>
                  {!unlocked && (
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center ring-2 ring-white dark:ring-[#11131c]">
                      <Lock className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-sm font-bold truncate ${
                        isSelected
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {persona.name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border shrink-0 ${tierBadge.className}`}
                    >
                      {tierBadge.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {persona.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="p-3 border-t border-slate-200/70 dark:border-slate-800/70 space-y-1">
        <button
          onClick={() => {
            setActiveView("pricing");
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            activeView === "pricing"
              ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
          }`}
        >
          <Zap className="w-4 h-4 text-amber-500" />
          <span>Langganan & Top-Up Kuota</span>
        </button>

        <button
          onClick={() => {
            setActiveView("hotlines");
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            activeView === "hotlines"
              ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
          }`}
        >
          <Phone className="w-4 h-4 text-rose-500" />
          <span>Kontak Darurat & Konseling</span>
        </button>

        <button
          onClick={() => {
            onOpenSettings();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
        >
          <Settings className="w-4 h-4 text-slate-400" />
          <span>Pengaturan & Privasi</span>
        </button>

        <button
          onClick={() => {
            onOpenGuidelines();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
        >
          <BookOpen className="w-4 h-4 text-indigo-400" />
          <span>Panduan & Disclaimer</span>
        </button>

        <button
          onClick={() => {
            setActiveView("about");
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            activeView === "about"
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
          }`}
        >
          <Info className="w-4 h-4 text-emerald-500" />
          <span>About & Kerja Sama</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 xl:w-80 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative w-80 max-w-[85vw] h-full z-10 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
