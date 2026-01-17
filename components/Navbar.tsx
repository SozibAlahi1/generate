"use client";

import { useState, useEffect } from "react";
import { Layers, Moon, Sun, LogIn, LogOut, Shield, Crown, Sparkles } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
    const [mounted, setMounted] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const { data: session } = useSession();

    useEffect(() => {
        setMounted(true);
        // Check theme
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        } else {
            setIsDark(false);
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            setIsDark(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setIsDark(true);
        }
    };

    const openAuthModal = () => {
        window.dispatchEvent(new CustomEvent('open-auth-modal'));
    };

    if (!mounted) return <nav className="sticky top-0 z-50 border-b border-white/50 dark:border-slate-700/50 h-[73px] bg-white/70 dark:bg-[#0f172a]/90 backdrop-blur-xl"></nav>;

    return (
        <nav className="sticky top-0 z-50 border-b transition-all duration-300
    bg-white/70 backdrop-blur-xl border-white/50
    dark:bg-[#0f172a]/90 dark:backdrop-blur-xl dark:border-slate-800/50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
                        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-500/20">
                            <Layers className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">ইমেজ<span className="gradient-text">ফ্লুয়েন্সি</span></h1>
                            {/* @ts-ignore */}
                            {(session?.user as any)?.isPremium ? (
                                <div className="flex items-center gap-2">
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gradient-to-r from-amber-400 to-yellow-500 text-white shadow-lg shadow-amber-500/20 uppercase tracking-wide flex items-center gap-1">
                                        <Crown className="w-3 h-3" /> PRO MEMBER
                                    </span>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">PRO CONVERTER</span>
                                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 uppercase">Free Plan</span>
                                </div>
                            )}
                        </div>
                    </Link>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-1 mx-6">
                    <Link href="/" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        <span>কনভার্টার</span>
                    </Link>
                    <Link href="/tools/remove-background" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2">
                        <span className="w-4 h-4 flex items-center justify-center font-serif italic text-lg leading-none">R</span>
                        <span>রিমুভার</span>
                    </Link>
                    <Link href="/tools/enhance-image" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        <span>ইনহেন্সার</span>
                    </Link>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                    <button onClick={toggleTheme} className="p-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                        {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </button>

                    <div id="authContainer">
                        {session?.user ? (
                            <div className="flex items-center gap-2">
                                {/* @ts-ignore */}
                                {session.user.role === 'admin' && (
                                    <Link href="/admin" className="p-2 rounded-xl text-emerald-600 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 transition-all font-bold text-sm hidden sm:flex items-center gap-1" title="Admin Panel">
                                        <Shield className="w-4 h-4" />
                                        <span>এডমিন</span>
                                    </Link>
                                )}

                                <button onClick={() => signOut()} className="p-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all" title="লগআউট">
                                    <LogOut className="w-5 h-5" />
                                </button>
                                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                                    <div className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold">
                                        {session.user.name?.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="text-sm font-bold text-blue-700 dark:text-blue-300 truncate max-w-[100px]">{session.user.name}</span>
                                </div>
                            </div>
                        ) : (
                            <button onClick={openAuthModal} className="px-4 py-2 rounded-xl font-bold text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-all flex items-center gap-2">
                                <LogIn className="w-4 h-4" />
                                <span>লগিন</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
