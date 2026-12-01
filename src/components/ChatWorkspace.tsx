import React, { useState, useRef, useEffect } from "react";
import { Message, PersonaConfig, SubscriptionTier } from "../types";
import { ACCENT_STYLES } from "./PersonaAccent";
import { getTierPlan } from "../data/tiers";
import { useSubscription } from "../utils/SubscriptionContext";
import { useSettings } from "../utils/SettingsContext";
import { classifyTextIntent } from "../utils/svmClassifier";
import { filterProfanity } from "../utils/profanityFilter";
import {
  formatMemoryForPrompt,
  recordCrossSessionMemory,
} from "../utils/memoryManager";
import Markdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import {
  Send,
  RotateCcw,
  ShieldAlert,
  Phone,
  Lock,
  Zap,
  Sparkles,
  Download,
  Infinity as InfinityIcon,
  BrainCircuit,
  Cpu,
} from "lucide-react";

interface ChatWorkspaceProps {
  persona: PersonaConfig;
  messages: Message[];
  onUpdateMessages: (updater: (prev: Message[]) => Message[]) => void;
  onResetChat: () => void;
  onNavigateHotlines: () => void;
  onNavigatePricing: () => void;
  onQuickTopUp: () => void;
  onQuickUpgrade: (tier: SubscriptionTier) => void;
}

export default function ChatWorkspace({
  persona,
  messages,
  onUpdateMessages,
  onResetChat,
  onNavigateHotlines,
  onNavigatePricing,
  onQuickTopUp,
  onQuickUpgrade,
}: ChatWorkspaceProps) {
  const {
    tier,
    dailyLimit,
    remainingDaily,
    bonusCredits,
    isFupReached,
    isQuotaExhausted,
    consumeMessage,
  } = useSubscription();
  const currentPlan = getTierPlan(tier);
  const { settings } = useSettings();
  const accent = ACCENT_STYLES[persona.accent];

  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 130)}px`;
    }
  }, [inputText]);

  const playReplyChime = () => {
    if (!settings.soundEffects) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(783.99, audioCtx.currentTime + 0.12);
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime);
      osc.stop(audioCtx.currentTime + 0.16);
    } catch {
      // ignore audio restrictions
    }
  };

  const pickOfflineReply = (category: string): string => {
    const pool = persona.offlineReplies[category] || persona.offlineReplies.default;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const handleExportChat = () => {
    if (tier !== "pro") {
      onQuickUpgrade("pro");
      return;
    }
    const md = messages
      .map(
        (m) =>
          `### ${m.role === "user" ? "Kamu" : persona.name}\n${m.text}\n`
      )
      .join("\n---\n\n");
    const blob = new Blob([`# Catatan Sesi Teduhin — ${persona.name}\n\n${md}`], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `teduhin-${persona.id}-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSend = async (overrideText?: string) => {
    const raw = (overrideText ?? inputText).trim();
    if (!raw || loading) return;

    setErrorBanner(null);

    const processedText = settings.profanityFilter ? filterProfanity(raw) : raw;
    const svmResult = classifyTextIntent(processedText);
    const isCrisisLocal = svmResult.category === "crisis";

    // Quota check: never block crisis messages!
    if (!isCrisisLocal && isQuotaExhausted) {
      return;
    }

    if (!isCrisisLocal) {
      const allowed = consumeMessage();
      if (!allowed) return;
    }

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: processedText,
      timestamp: Date.now(),
      personaId: persona.id,
      svmResult,
    };

    const historySnapshot = messages.slice(-10).map((m) => ({
      role: m.role,
      text: m.text,
    }));
    const sessionMemory = formatMemoryForPrompt(persona.id);

    // Record cross-session memory locally
    recordCrossSessionMemory(persona.id, processedText, svmResult.primaryEmotion);

    onUpdateMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setInputText("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: processedText,
          chatHistory: historySnapshot,
          personaId: persona.id,
          userTier: tier,
          sessionMemory,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Gagal menghubungi server.");
      }

      let replyText = data.text as string | undefined;
      if (data.demoMode || !replyText) {
        // Use persona-specific empathetic reply adapted to SVM emotion category
        replyText = pickOfflineReply(svmResult.category);
      }

      const botMsg: Message = {
        id: `m-${Date.now()}`,
        role: "model",
        text: replyText,
        timestamp: Date.now(),
        personaId: persona.id,
        crisisTriggered: Boolean(data.crisisTriggered || isCrisisLocal),
      };

      onUpdateMessages((prev) => [...prev, botMsg]);
      playReplyChime();
    } catch (err: any) {
      // Fallback gracefully so chat still feels responsive
      const fallbackMsg: Message = {
        id: `m-${Date.now()}`,
        role: "model",
        text: pickOfflineReply(svmResult.category),
        timestamp: Date.now(),
        personaId: persona.id,
        crisisTriggered: isCrisisLocal,
      };
      onUpdateMessages((prev) => [...prev, fallbackMsg]);
      setErrorBanner(err?.message || null);
      playReplyChime();
    } finally {
      setLoading(false);
    }
  };

  const hasCrisisInThread = messages.some((m) => m.crisisTriggered);
  const canSeeEmotionInsights = tier === "plus" || tier === "pro";

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Persona Top Header */}
      <div className="px-4 sm:px-6 py-3.5 bg-white/80 dark:bg-[#11131c]/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center text-xl shadow-md shrink-0`}
          >
            {persona.avatarEmoji}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                {persona.name}
              </h2>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                <Cpu className="w-2.5 h-2.5" />
                {currentPlan.aiModelLabel}
              </span>
              <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Memori Aktif
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
              {persona.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Quota Pill */}
          <button
            onClick={onNavigatePricing}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
              isQuotaExhausted
                ? "bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30"
                : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-500/50"
            }`}
            title="Kelola kuota pesan & langganan"
          >
            {dailyLimit === null ? (
              <>
                <InfinityIcon className="w-3.5 h-3.5 text-emerald-500" />
                <span>Unlimited</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {(remainingDaily ?? 0) + bonusCredits} pesan tersisa
                </span>
              </>
            )}
          </button>

          {/* Export Chat (Pro Feature) */}
          <button
            onClick={handleExportChat}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer relative"
            title={
              tier === "pro"
                ? "Ekspor catatan sesi (.md)"
                : "Ekspor catatan (Fitur Lentera Pro)"
            }
          >
            <Download className="w-4 h-4" />
            {tier !== "pro" && (
              <Lock className="w-2.5 h-2.5 text-amber-500 absolute top-1 right-1" />
            )}
          </button>

          {/* Reset Chat */}
          <button
            onClick={onResetChat}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Mulai sesi baru"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Crisis Emergency Banner */}
      {hasCrisisInThread && (
        <div className="mx-4 sm:mx-6 mt-3 p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <div className="text-xs text-rose-800 dark:text-rose-200">
              <p className="font-bold">Butuh Bantuan Darurat Sekarang?</p>
              <p className="opacity-90 mt-0.5">
                Hubungi SEJIWA 119 Ext 8 (Gratis 24 Jam) atau lihat daftar konselor resmi.
              </p>
            </div>
          </div>
          <button
            onClick={onNavigateHotlines}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Buka Kontak Darurat</span>
          </button>
        </div>
      )}

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="max-w-3xl mx-auto space-y-5">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div
                  className={`flex items-end gap-2.5 max-w-[90%] sm:max-w-[82%] ${
                    isUser ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {!isUser && (
                    <div
                      className={`w-8 h-8 rounded-xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center text-base shrink-0 shadow-sm mb-1`}
                    >
                      {persona.avatarEmoji}
                    </div>
                  )}

                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm break-words ${
                      isUser
                        ? `${accent.bubble} rounded-br-sm`
                        : msg.crisisTriggered
                        ? "bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-slate-800 dark:text-rose-100 rounded-bl-sm"
                        : "bg-white dark:bg-[#171a29] border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-sm"
                    }`}
                  >
                    <div className="markdown-body">
                      <Markdown rehypePlugins={[rehypeSanitize]}>{msg.text}</Markdown>
                    </div>
                  </div>
                </div>

                {/* SVM Emotion Insight Pill (Plus/Pro feature) */}
                {isUser && msg.svmResult && settings.showEmotionInsights && (
                  <div className="mt-1.5 mr-1 flex items-center gap-1.5">
                    {canSeeEmotionInsights ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                        <BrainCircuit className="w-3 h-3" />
                        <span>
                          Emosi terdeteksi: {msg.svmResult.primaryEmotion} • Skor{" "}
                          {msg.svmResult.sentimentScore}/10
                        </span>
                      </span>
                    ) : (
                      <button
                        onClick={() => onQuickUpgrade("plus")}
                        className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 hover:text-indigo-500 transition-colors cursor-pointer"
                      >
                        <Lock className="w-2.5 h-2.5" />
                        <span>Analisis Emosi AI (Paket Plus)</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-end gap-2.5">
              <div
                className={`w-8 h-8 rounded-xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center text-base shrink-0`}
              >
                {persona.avatarEmoji}
              </div>
              <div className="rounded-2xl rounded-bl-sm px-4 py-3 bg-white dark:bg-[#171a29] border border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0ms]" />
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}

          <div ref={scrollRef} />
        </div>
      </div>

      {/* Bottom Area: Starter Prompts, Quota Paywall Banner, or Input Box */}
      <div className="px-4 sm:px-6 pb-4 pt-2 bg-gradient-to-t from-slate-50 via-slate-50/95 to-transparent dark:from-[#0b0d14] dark:via-[#0b0d14]/95 shrink-0">
        <div className="max-w-3xl mx-auto space-y-3">
          {errorBanner && (
            <p className="text-[11px] text-amber-600 dark:text-amber-400 text-center">
              Mode respons cepat aktif ({errorBanner})
            </p>
          )}

          {/* Starter Prompt Chips */}
          {settings.showSuggestions && messages.length <= 2 && !isQuotaExhausted && (
            <div className="flex flex-wrap gap-2">
              {persona.starterPrompts.map((prompt) => (
                <button
                  key={prompt.text}
                  onClick={() => handleSend(prompt.text)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white dark:bg-[#151826] border border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-300 transition-all shadow-xs cursor-pointer"
                >
                  <span>{prompt.icon}</span>
                  <span>{prompt.text}</span>
                </button>
              ))}
            </div>
          )}

          {/* Quota Exhausted Paywall Card */}
          {isQuotaExhausted ? (
            <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-amber-500/10 border border-indigo-500/30 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-300 font-extrabold text-sm">
                    <Lock className="w-4 h-4" />
                    <span>
                      {isFupReached
                        ? "Batas Wajar Bulanan (FUP) Tercapai"
                        : "Kuota Pesan Harianmu Sudah Habis"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isFupReached
                      ? "Kamu telah mencapai batas Fair Usage Policy (FUP) bulanan paketmu. Tambah kuota top-up instan atau tingkatkan paket untuk melanjutkan sesi."
                      : `Upgrade ke Teduh Plus (100 pesan/hari) atau Lentera Pro (Unlimited harian), atau beli paket top-up kuota instan untuk lanjut ngobrol dengan ${persona.name}.`}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                  <button
                    onClick={onQuickTopUp}
                    className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    +25 Pesan (Rp 15rb)
                  </button>
                  <button
                    onClick={onNavigatePricing}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Upgrade Paket</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Active Message Input */
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="relative flex items-end gap-2 p-2 rounded-2xl bg-white dark:bg-[#151826] border border-slate-200/90 dark:border-slate-800 shadow-lg shadow-slate-900/5 focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/15 transition-all"
            >
              <textarea
                ref={textareaRef}
                rows={1}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={`Ceritakan apa pun ke ${persona.name}... (Shift+Enter untuk baris baru)`}
                className="flex-1 bg-transparent resize-none px-3 py-2 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none max-h-32"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || loading}
                className={`p-2.5 rounded-xl text-white bg-gradient-to-r ${accent.gradient} disabled:opacity-40 hover:opacity-95 transition-all shadow-md cursor-pointer shrink-0`}
                aria-label="Kirim pesan"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-[10px] text-center text-slate-400 dark:text-slate-500">
            Teduhin adalah sahabat refleksi AI, bukan pengganti psikolog klinis atau dokter.
            Keadaan darurat selalu bebas kuota.
          </p>
        </div>
      </div>
    </div>
  );
}
