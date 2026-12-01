import { PersonaConfig, SubscriptionTier } from "../types";

export const ACCENT_STYLES: Record<
  PersonaConfig["accent"],
  {
    bgSoft: string;
    border: string;
    text: string;
    badge: string;
    gradient: string;
    ring: string;
    bubble: string;
  }
> = {
  rose: {
    bgSoft: "bg-rose-500/10 dark:bg-rose-500/15",
    border: "border-rose-500/30",
    text: "text-rose-600 dark:text-rose-300",
    badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25",
    gradient: "from-rose-500 to-pink-600",
    ring: "ring-rose-500/40",
    bubble: "bg-rose-600 text-white",
  },
  amber: {
    bgSoft: "bg-amber-500/10 dark:bg-amber-500/15",
    border: "border-amber-500/30",
    text: "text-amber-600 dark:text-amber-300",
    badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25",
    gradient: "from-amber-500 to-orange-500",
    ring: "ring-amber-500/40",
    bubble: "bg-amber-600 text-white",
  },
  indigo: {
    bgSoft: "bg-indigo-500/10 dark:bg-indigo-500/15",
    border: "border-indigo-500/30",
    text: "text-indigo-600 dark:text-indigo-300",
    badge: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
    gradient: "from-indigo-500 to-violet-600",
    ring: "ring-indigo-500/40",
    bubble: "bg-indigo-600 text-white",
  },
  sky: {
    bgSoft: "bg-sky-500/10 dark:bg-sky-500/15",
    border: "border-sky-500/30",
    text: "text-sky-600 dark:text-sky-300",
    badge: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/25",
    gradient: "from-sky-500 to-cyan-500",
    ring: "ring-sky-500/40",
    bubble: "bg-sky-600 text-white",
  },
  emerald: {
    bgSoft: "bg-emerald-500/10 dark:bg-emerald-500/15",
    border: "border-emerald-500/30",
    text: "text-emerald-600 dark:text-emerald-300",
    badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
    gradient: "from-emerald-500 to-teal-600",
    ring: "ring-emerald-500/40",
    bubble: "bg-emerald-600 text-white",
  },
  purple: {
    bgSoft: "bg-purple-500/10 dark:bg-purple-500/15",
    border: "border-purple-500/30",
    text: "text-purple-600 dark:text-purple-300",
    badge: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/25",
    gradient: "from-purple-500 to-fuchsia-600",
    ring: "ring-purple-500/40",
    bubble: "bg-purple-600 text-white",
  },
};

export const TIER_BADGE_STYLES: Record<
  SubscriptionTier,
  { label: string; className: string }
> = {
  free: {
    label: "Gratis",
    className:
      "bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300/60 dark:border-slate-700",
  },
  plus: {
    label: "Plus",
    className:
      "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
  },
  pro: {
    label: "Pro",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
};
