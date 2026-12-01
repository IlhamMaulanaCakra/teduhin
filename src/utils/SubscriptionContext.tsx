import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { SubscriptionTier } from "../types";
import { getTierPlan } from "../data/tiers";
import { isPersonaUnlocked } from "../data/personas";

interface SubscriptionState {
  tier: SubscriptionTier;
  billingCycle: "monthly" | "yearly";
  usedToday: number;
  usedThisMonth: number;
  bonusCredits: number;
  lastResetDate: string; // YYYY-MM-DD
  lastResetMonth: string; // YYYY-MM
}

interface SubscriptionContextType {
  tier: SubscriptionTier;
  billingCycle: "monthly" | "yearly";
  usedToday: number;
  usedThisMonth: number;
  bonusCredits: number;
  dailyLimit: number | null; // null = unlimited harian
  monthlyFupLimit: number;
  remainingDaily: number | null;
  remainingMonthlyFup: number;
  totalAvailable: number | null;
  isFupReached: boolean;
  isQuotaExhausted: boolean;
  canAccessPersona: (requiredTier: SubscriptionTier) => boolean;
  consumeMessage: () => boolean;
  upgradeTier: (newTier: SubscriptionTier, cycle?: "monthly" | "yearly") => void;
  addBonusCredits: (amount: number) => void;
  resetDemoQuota: () => void;
  exhaustDemoQuota: () => void;
}

const STORAGE_KEY = "teduhin_subscription_v2";

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

function getMonthKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

const defaultState: SubscriptionState = {
  tier: "free",
  billingCycle: "monthly",
  usedToday: 0,
  usedThisMonth: 0,
  bonusCredits: 0,
  lastResetDate: getTodayKey(),
  lastResetMonth: getMonthKey(),
};

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SubscriptionState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SubscriptionState>;
        const today = getTodayKey();
        const month = getMonthKey();
        return {
          ...defaultState,
          ...parsed,
          usedToday: parsed.lastResetDate === today ? parsed.usedToday ?? 0 : 0,
          usedThisMonth: parsed.lastResetMonth === month ? parsed.usedThisMonth ?? 0 : 0,
          lastResetDate: today,
          lastResetMonth: month,
        };
      }
    } catch {
      // ignore
    }
    return defaultState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const plan = getTierPlan(state.tier);
  const dailyLimit = plan.dailyQuota;
  const monthlyFupLimit = plan.monthlyFupLimit;

  const remainingDaily =
    dailyLimit === null ? null : Math.max(0, dailyLimit - state.usedToday);
  const remainingMonthlyFup = Math.max(0, monthlyFupLimit - state.usedThisMonth);
  const isFupReached = remainingMonthlyFup <= 0 && state.bonusCredits <= 0;

  const totalAvailable =
    remainingDaily === null
      ? remainingMonthlyFup + state.bonusCredits
      : Math.min(remainingDaily, remainingMonthlyFup) + state.bonusCredits;

  const isQuotaExhausted = totalAvailable <= 0;

  const canAccessPersona = (requiredTier: SubscriptionTier) => {
    return isPersonaUnlocked(requiredTier, state.tier);
  };

  const consumeMessage = (): boolean => {
    const today = getTodayKey();
    const month = getMonthKey();

    const effectiveUsedToday = state.lastResetDate === today ? state.usedToday : 0;
    const effectiveUsedMonth = state.lastResetMonth === month ? state.usedThisMonth : 0;
    const effectiveRemMonth = Math.max(0, monthlyFupLimit - effectiveUsedMonth);
    const effectiveRemDaily =
      dailyLimit === null ? Infinity : Math.max(0, dailyLimit - effectiveUsedToday);

    // Within daily & monthly FUP limits
    if (effectiveRemDaily > 0 && effectiveRemMonth > 0) {
      setState((prev) => ({
        ...prev,
        usedToday: effectiveUsedToday + 1,
        usedThisMonth: effectiveUsedMonth + 1,
        lastResetDate: today,
        lastResetMonth: month,
      }));
      return true;
    }

    // Fallback to top-up bonus credits if daily or monthly FUP reached
    if (state.bonusCredits > 0) {
      setState((prev) => ({
        ...prev,
        bonusCredits: Math.max(0, prev.bonusCredits - 1),
        lastResetDate: today,
        lastResetMonth: month,
      }));
      return true;
    }

    return false;
  };

  const upgradeTier = (newTier: SubscriptionTier, cycle: "monthly" | "yearly" = "monthly") => {
    setState((prev) => ({
      ...prev,
      tier: newTier,
      billingCycle: cycle,
      usedToday: 0,
      lastResetDate: getTodayKey(),
      lastResetMonth: getMonthKey(),
    }));
  };

  const addBonusCredits = (amount: number) => {
    setState((prev) => ({
      ...prev,
      bonusCredits: prev.bonusCredits + amount,
    }));
  };

  const resetDemoQuota = () => {
    setState((prev) => ({
      ...prev,
      usedToday: 0,
      usedThisMonth: 0,
      lastResetDate: getTodayKey(),
      lastResetMonth: getMonthKey(),
    }));
  };

  const exhaustDemoQuota = () => {
    setState((prev) => ({
      ...prev,
      usedToday: dailyLimit ?? prev.usedToday,
      usedThisMonth: monthlyFupLimit,
      bonusCredits: 0,
      lastResetDate: getTodayKey(),
      lastResetMonth: getMonthKey(),
    }));
  };

  return (
    <SubscriptionContext.Provider
      value={{
        tier: state.tier,
        billingCycle: state.billingCycle,
        usedToday: state.usedToday,
        usedThisMonth: state.usedThisMonth,
        bonusCredits: state.bonusCredits,
        dailyLimit,
        monthlyFupLimit,
        remainingDaily,
        remainingMonthlyFup,
        totalAvailable,
        isFupReached,
        isQuotaExhausted,
        canAccessPersona,
        consumeMessage,
        upgradeTier,
        addBonusCredits,
        resetDemoQuota,
        exhaustDemoQuota,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) {
    throw new Error("useSubscription must be used within a SubscriptionProvider");
  }
  return ctx;
}
