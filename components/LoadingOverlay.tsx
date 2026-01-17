"use client";
import { Zap } from "lucide-react";

export default function LoadingOverlay({
    isVisible,
    progress
}: {
    isVisible: boolean;
    progress: string;
}) {
    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg z-[60] flex flex-col items-center justify-center transition-opacity duration-300">
            <div className="relative w-24 h-24 mb-6">
                <svg className="animate-spin w-full h-full text-blue-600/20 dark:text-blue-400/20" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-blue-600 dark:text-blue-400 fill-blue-600 dark:fill-blue-400 animate-pulse" />
                </div>
            </div>
            <h4 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">অপটিমাইজ করা হচ্ছে...</h4>
            <p className="text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-800 px-4 py-1 rounded-full">{progress}</p>
        </div>
    );
}
