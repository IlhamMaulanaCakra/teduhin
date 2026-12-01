import React, { useState } from "react";
import { QuotaPack, SubscriptionTier } from "../types";
import { formatRupiah, getTierPlan } from "../data/tiers";
import { useSubscription } from "../utils/SubscriptionContext";
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  CreditCard,
  Loader2,
} from "lucide-react";

export type CheckoutTarget =
  | { type: "tier"; tier: SubscriptionTier; cycle: "monthly" | "yearly" }
  | { type: "pack"; pack: QuotaPack }
  | null;

interface CheckoutModalProps {
  target: CheckoutTarget;
  onClose: () => void;
  onSuccess?: (message: string) => void;
}

const PAYMENT_METHODS = [
  { id: "qris", name: "QRIS Instan", desc: "GoPay, OVO, Dana, ShopeePay, BCA" },
  { id: "va", name: "Virtual Account", desc: "BCA, Mandiri, BNI, BRI" },
  { id: "card", name: "Kartu Kredit / Debit", desc: "Visa, Mastercard" },
];

export default function CheckoutModal({
  target,
  onClose,
  onSuccess,
}: CheckoutModalProps) {
  const { upgradeTier, addBonusCredits } = useSubscription();
  const [selectedMethod, setSelectedMethod] = useState("qris");
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);

  if (!target) return null;

  const isTier = target.type === "tier";
  const plan = isTier ? getTierPlan(target.tier) : null;
  const amount = isTier
    ? target.cycle === "yearly"
      ? (plan?.yearlyPrice || 0) * 12
      : plan?.monthlyPrice || 0
    : target.pack.price;

  const title = isTier
    ? `Langganan ${plan?.name} (${target.cycle === "yearly" ? "Tahunan" : "Bulanan"})`
    : `Top-Up ${target.pack.name} (+${target.pack.messages} Pesan)`;

  const handleConfirmPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      if (isTier) {
        upgradeTier(target.tier, target.cycle);
      } else {
        addBonusCredits(target.pack.messages);
      }
      setProcessing(false);
      setCompleted(true);
      setTimeout(() => {
        onSuccess?.(
          isTier
            ? `Selamat! Paket ${plan?.name} kini aktif.`
            : `Berhasil! +${target.pack.messages} kuota pesan ditambahkan.`
        );
        setCompleted(false);
        onClose();
      }, 1100);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#141724] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Konfirmasi Pembayaran
            </h3>
          </div>
          <button
            onClick={onClose}
            disabled={processing}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {completed ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Pembayaran Berhasil!
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Akses fitur & kuota pesanmu langsung aktif sekarang.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Order Summary */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0d0f18] border border-slate-200/80 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Ringkasan Pesanan
                </p>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    {title}
                  </span>
                  <span className="font-extrabold text-lg text-indigo-600 dark:text-indigo-400">
                    {formatRupiah(amount)}
                  </span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Metode Pembayaran (Mode Demo)
                </p>
                {PAYMENT_METHODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedMethod === m.id
                        ? "border-indigo-500 bg-indigo-500/10"
                        : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        {m.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {m.desc}
                      </p>
                    </div>
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        selectedMethod === m.id
                          ? "border-indigo-500"
                          : "border-slate-300 dark:border-slate-600"
                      }`}
                    >
                      {selectedMethod === m.id && (
                        <div className="w-2 h-2 rounded-full bg-indigo-500" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Security Notice */}
              <div className="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 bg-slate-100/70 dark:bg-slate-800/50 p-3 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  Ini adalah simulasi pembayaran untuk menguji sistem langganan dan paywall secara
                  instan tanpa biaya nyata.
                </span>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleConfirmPayment}
                disabled={processing}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Memproses Pembayaran...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Bayar {formatRupiah(amount)} & Aktifkan Sekarang</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
