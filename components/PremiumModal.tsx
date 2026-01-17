"use client";
import { X, Crown, CreditCard } from "lucide-react";
import { toast } from "sonner";

export default function PremiumModal({ isOpen, onClose, freeLimit = 5 }: { isOpen: boolean; onClose: () => void; freeLimit?: number }) {
    if (!isOpen) return null;

    const activatePremium = () => {
        toast.info("দুঃখিত! বর্তমানে অনলাইন পেমেন্ট গেটওয়ে যুক্ত করা হয়নি। প্রিমিয়াম এক্সেস নিতে এডমিনের সাথে যোগাযোগ করুন।");
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 modal-backdrop" onClick={onClose}></div>
            <div className="bg-white dark:bg-slate-800 rounded-[2rem] shadow-2xl max-w-md w-full relative z-10 overflow-hidden animate-enter border dark:border-slate-700">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500"></div>
                <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white rounded-full p-1 transition-colors">
                    <X className="w-6 h-6" />
                </button>

                <div className="pt-20 px-8 pb-8 text-center relative">
                    <div className="w-24 h-24 bg-white dark:bg-slate-800 rounded-full mx-auto shadow-xl flex items-center justify-center mb-6 relative z-10">
                        <Crown className="w-12 h-12 text-yellow-500 fill-yellow-500" />
                    </div>

                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">লিমিট শেষ হয়ে গেছে!</h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">একসাথে সর্বোচ্চ {freeLimit}টি ছবি কনভার্ট করতে পারেন। আনলিমিটেড কনভার্শন করতে প্রিমিয়াম প্ল্যান কিনুন।</p>

                    <div className="space-y-3">
                        <button onClick={activatePremium} className="w-full py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-white font-bold rounded-xl shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                            <CreditCard className="w-5 h-5" />
                            <span>প্রিমিয়াম কিনুন (৳৫০০/মাস)</span>
                        </button>
                        <button onClick={onClose} className="w-full py-3 text-slate-400 dark:text-slate-500 font-semibold hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                            থাক, পরে করব
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
