"use client";
import { Sliders, Check, ChevronDown, Sparkles, DownloadCloud, Crown } from "lucide-react";

interface SettingsPanelProps {
    quality: number;
    setQuality: (q: number) => void;
    format: string;
    setFormat: (f: string) => void;
    onDownloadAll: () => void;
    totalFiles: number;
    savedSize: string;
    isProcessing: boolean;
    canDownload: boolean;
    user: { name?: string | null } | null;
    usageCount: number;
    limit?: number;
    isPremium?: boolean;
}

export default function SettingsPanel({
    quality,
    setQuality,
    format,
    setFormat,
    onDownloadAll,
    totalFiles,
    savedSize,
    isProcessing,
    canDownload,
    user,
    usageCount,
    limit = 50,
    isPremium = false
}: SettingsPanelProps) {

    const savedIsPositive = !savedSize.startsWith('+');

    return (
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6 animate-enter" style={{ animationDelay: "0.1s" }}>
            <div className="p-6 sm:p-8 rounded-3xl relative overflow-hidden transition-all duration-300 
            bg-white/70 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]
            dark:bg-[#0f172a]/95 dark:border-white/5 dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]">

                {/* User Welcome */}
                {user && (
                    <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30">
                                {user.name?.charAt(0).toUpperCase() || "U"}
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">স্বাগতম,</p>
                                <p className="font-bold text-slate-800 dark:text-white">{user.name}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Usage Limit */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">দৈনিক ব্যবহার</span>
                        <span className={`text-xs font-bold ${isPremium ? 'text-amber-500 dark:text-amber-400' : (usageCount >= limit ? 'text-red-600 dark:text-red-400' : 'text-blue-600 dark:text-blue-400')}`}>
                            {usageCount} / {limit}
                        </span>
                    </div>

                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden relative">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${isPremium ? 'bg-gradient-to-r from-amber-400 to-yellow-500' : (usageCount >= limit ? 'bg-red-500 dark:bg-red-500' : 'bg-blue-500 dark:bg-blue-600')}`}
                            style={{ width: `${Math.min((usageCount / limit) * 100, 100)}%` }}
                        ></div>
                    </div>

                    {isPremium ? (
                        <p className="text-[10px] text-amber-500/80 dark:text-amber-400/80 mt-2 font-semibold">আপনি প্রিমিয়াম মেম্বার! সর্বোচ্চ {limit} টি কনভার্ট করতে পারবেন।</p>
                    ) : (
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2">ফ্রিতে একসাথে সর্বোচ্চ {limit}টি ছবি কনভার্ট করা যাবে।</p>
                    )}
                </div>

                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100 dark:border-slate-700">
                    <div className="p-2 bg-blue-50 dark:bg-slate-700/50 rounded-lg text-blue-600 dark:text-blue-400">
                        <Sliders className="w-5 h-5" />
                    </div>
                    <h2 className="font-bold text-lg text-slate-700 dark:text-slate-200">কনফিগারেশন</h2>
                </div>

                <div className="space-y-8">
                    {/* Format Selection */}
                    <div className="group">
                        <label className="block text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3 ml-1">টার্গেট ফরম্যাট</label>
                        <div className="relative">
                            <select
                                value={format}
                                onChange={(e) => setFormat(e.target.value)}
                                className="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none appearance-none font-semibold text-slate-700 dark:text-slate-200 transition-all shadow-sm hover:border-blue-300 dark:hover:border-blue-700 cursor-pointer"
                            >
                                <option value="image/webp">WebP (আধুনিক ওয়েব)</option>
                                <option value="image/jpeg">JPG / JPEG (স্ট্যান্ডার্ড)</option>
                                <option value="image/png">PNG (ট্রান্সপারেন্ট)</option>
                            </select>
                            <div className="absolute right-4 top-4 p-1 bg-slate-100 dark:bg-slate-700 rounded-md pointer-events-none text-slate-500 dark:text-slate-400 group-hover:bg-blue-50 dark:group-hover:bg-slate-600 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                                <ChevronDown className="w-4 h-4" />
                            </div>
                        </div>
                    </div>

                    {/* Quality Slider */}
                    <div className={`p-4 bg-slate-50/80 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 ${format === 'image/png' ? 'opacity-50 pointer-events-none grayscale' : ''}`}>
                        <div className="flex justify-between items-center mb-4">
                            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                অপটিমাইজেশন
                            </label>
                            <span className="text-xs font-bold bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-md shadow-sm border border-blue-100 dark:border-slate-600">
                                {quality}%
                            </span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="100"
                            value={quality}
                            onChange={(e) => setQuality(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-blue-700"
                        />
                    </div>

                    {/* Action Button */}
                    <button
                        onClick={onDownloadAll}
                        disabled={!canDownload || isProcessing}
                        className="w-full py-4 px-6 btn-primary text-white font-bold rounded-2xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-blue-500/25"
                    >
                        {isProcessing ? (
                            <>...জিপ তৈরি হচ্ছে</>
                        ) : (
                            <>
                                <DownloadCloud className="w-5 h-5" />
                                <span>সব ডাউনলোড করুন</span>
                            </>
                        )}
                    </button>

                    {/* Stats */}
                    {(totalFiles > 0) && (
                        <div className="grid grid-cols-2 gap-3 animate-enter">
                            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm text-center">
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-1">ফাইল</p>
                                <p className="text-xl font-bold text-slate-700 dark:text-slate-200">{totalFiles}</p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm text-center">
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-1">সেভড</p>
                                <p className={`text-xl font-bold ${savedIsPositive ? 'text-emerald-500 dark:text-emerald-400' : 'text-amber-500 dark:text-amber-400'}`}>
                                    {savedSize}
                                </p>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
