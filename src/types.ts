import { ClassificationResult } from "./utils/svmClassifier";

export type Role = "user" | "model";

export type SubscriptionTier = "free" | "plus" | "pro";

export interface Message {
  id: string;
  role: Role;
  text: string;
  timestamp: number;
  personaId: string;
  crisisTriggered?: boolean;
  svmResult?: ClassificationResult;
}

export interface PersonaConfig {
  id: string;
  name: string;
  title: string;
  tagline: string;
  description: string;
  avatarEmoji: string;
  requiredTier: SubscriptionTier;
  accent: "rose" | "amber" | "indigo" | "sky" | "emerald" | "purple";
  specialties: string[];
  welcomeMessage: string;
  samplePreview: {
    userPrompt: string;
    botReply: string;
  };
  starterPrompts: { text: string; icon: string }[];
  systemPrompt: string;
  offlineReplies: Record<string, string[]>;
}

export interface TierPlan {
  id: SubscriptionTier;
  name: string;
  subtitle: string;
  aiModelLabel: string;
  monthlyPrice: number;
  yearlyPrice: number;
  dailyQuota: number | null; // null = unlimited harian (mengikuti FUP bulanan)
  monthlyFupLimit: number; // Fair Usage Policy bulanan
  badge?: string;
  highlight?: boolean;
  unlockedPersonaIds: string[];
  features: string[];
}

export interface QuotaPack {
  id: string;
  name: string;
  messages: number;
  price: number;
  badge?: string;
}
