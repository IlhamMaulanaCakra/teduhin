import React, { useState, useEffect } from "react";
import { PERSONAS, getPersonaById } from "./data/personas";
import { QUOTA_PACKS } from "./data/tiers";
import { Message, SubscriptionTier } from "./types";
import { useSubscription } from "./utils/SubscriptionContext";
import {
  clearCrossSessionMemory,
  loadPersistedThreads,
  savePersistedThreads,
} from "./utils/memoryManager";
import Sidebar, { ActiveView } from "./components/Sidebar";
import ChatWorkspace from "./components/ChatWorkspace";
import PersonaPaywallView from "./components/PersonaPaywallView";
import PricingView from "./components/PricingView";
import HotlineView from "./components/HotlineView";
import AboutView from "./components/AboutView";
import CheckoutModal, { CheckoutTarget } from "./components/CheckoutModal";
import SettingsModal from "./components/SettingsModal";
import GuidelinesDisclaimerModal from "./components/GuidelinesDisclaimerModal";
import { Menu, Sparkles, CheckCircle2 } from "lucide-react";

function createInitialThreads(): Record<string, Message[]> {
  const map: Record<string, Message[]> = {};
  for (const p of PERSONAS) {
    map[p.id] = [
      {
        id: `welcome-${p.id}`,
        role: "model",
        text: p.welcomeMessage,
        timestamp: Date.now(),
        personaId: p.id,
      },
    ];
  }
  return map;
}

export default function App() {
  const { canAccessPersona } = useSubscription();

  const [activeView, setActiveView] = useState<ActiveView>("chat");
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("nara");
  const [threads, setThreads] = useState<Record<string, Message[]>>(() => {
    const saved = loadPersistedThreads();
    const defaults = createInitialThreads();
    if (!saved) return defaults;
    const merged: Record<string, Message[]> = { ...defaults };
    for (const p of PERSONAS) {
      if (Array.isArray(saved[p.id]) && saved[p.id].length > 0) {
        merged[p.id] = saved[p.id];
      }
    }
    return merged;
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  // Selalu muncul setiap kali user membuka website
  const [disclaimerOpen, setDisclaimerOpen] = useState(true);
  const [isInitialDisclaimer, setIsInitialDisclaimer] = useState(true);
  const [checkoutTarget, setCheckoutTarget] = useState<CheckoutTarget>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    savePersistedThreads(threads);
  }, [threads]);

  const activePersona = getPersonaById(selectedPersonaId);
  const isUnlocked = canAccessPersona(activePersona.requiredTier);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleUpdateMessages = (updater: (prev: Message[]) => Message[]) => {
    setThreads((prev) => ({
      ...prev,
      [selectedPersonaId]: updater(prev[selectedPersonaId] || []),
    }));
  };

  const handleResetChat = () => {
    setThreads((prev) => ({
      ...prev,
      [selectedPersonaId]: [
        {
          id: `welcome-${selectedPersonaId}-${Date.now()}`,
          role: "model",
          text: activePersona.welcomeMessage,
          timestamp: Date.now(),
          personaId: selectedPersonaId,
        },
      ],
    }));
  };

  const handleClearAllMemory = () => {
    clearCrossSessionMemory();
    setThreads(createInitialThreads());
    setSettingsOpen(false);
    showToast("Memori lintas sesi & seluruh riwayat chat berhasil dihapus.");
  };

  return (
    <div className="min-h-screen h-screen flex bg-slate-50 dark:bg-[#0b0d14] text-slate-900 dark:text-slate-100 overflow-hidden transition-colors duration-200">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-indigo-500/10 dark:bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-purple-500/10 dark:bg-purple-600/10 blur-[120px]" />
      </div>

      {/* Left Sidebar */}
      <div className="relative z-20">
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          selectedPersonaId={selectedPersonaId}
          onSelectPersona={setSelectedPersonaId}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenGuidelines={() => {
            setIsInitialDisclaimer(false);
            setDisclaimerOpen(true);
          }}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
      </div>

      {/* Right Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 h-screen relative z-10">
        {/* Mobile Top Bar */}
        <header className="lg:hidden px-4 py-3 bg-white/90 dark:bg-[#11131c]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Buka menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-extrabold text-base tracking-tight">Teduhin</span>
          </div>

          <button
            onClick={() => setActiveView("pricing")}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-indigo-600 text-white cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Paket</span>
          </button>
        </header>

        {/* Active View Content */}
        {activeView === "chat" &&
          (isUnlocked ? (
            <ChatWorkspace
              persona={activePersona}
              messages={threads[selectedPersonaId] || []}
              onUpdateMessages={handleUpdateMessages}
              onResetChat={handleResetChat}
              onNavigateHotlines={() => setActiveView("hotlines")}
              onNavigatePricing={() => setActiveView("pricing")}
              onQuickTopUp={() =>
                setCheckoutTarget({ type: "pack", pack: QUOTA_PACKS[0] })
              }
              onQuickUpgrade={(targetTier: SubscriptionTier) =>
                setCheckoutTarget({ type: "tier", tier: targetTier, cycle: "monthly" })
              }
            />
          ) : (
            <PersonaPaywallView
              persona={activePersona}
              onUpgradeClick={(targetTier) =>
                setCheckoutTarget({ type: "tier", tier: targetTier, cycle: "monthly" })
              }
              onViewAllPlans={() => setActiveView("pricing")}
            />
          ))}

        {activeView === "pricing" && (
          <PricingView
            onSelectTierCheckout={(tier, cycle) =>
              setCheckoutTarget({ type: "tier", tier, cycle })
            }
            onSelectPackCheckout={(pack) =>
              setCheckoutTarget({ type: "pack", pack })
            }
          />
        )}

        {activeView === "hotlines" && <HotlineView />}

        {activeView === "about" && <AboutView onShowToast={showToast} />}
      </div>

      {/* Modals */}
      <CheckoutModal
        target={checkoutTarget}
        onClose={() => setCheckoutTarget(null)}
        onSuccess={(msg) => showToast(msg)}
      />

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onClearMemory={handleClearAllMemory}
      />

      <GuidelinesDisclaimerModal
        isOpen={disclaimerOpen}
        onClose={() => {
          setDisclaimerOpen(false);
          setIsInitialDisclaimer(false);
        }}
        onNavigateHotlines={() => setActiveView("hotlines")}
        requireAcknowledgement={isInitialDisclaimer}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-600 text-white text-xs font-bold shadow-xl">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
