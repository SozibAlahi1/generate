"use client";
import { useState, useEffect } from "react";
import { X, Mail, Lock, User, ArrowRight } from "lucide-react";
import { signIn } from "next-auth/react";
import { toast } from "sonner";

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true); // Set loading true on submit

        if (activeTab === 'login') {
            try {
                const result = await signIn('credentials', {
                    redirect: false,
                    email: email,
                    password: password,
                });

                if (result?.error) {
                    toast.error(result.error); // Specific error message
                } else {
                    toast.success("সফলভাবে লগইন হয়েছে!");
                    onClose();
                    window.location.reload();
                }
            } catch (error) {
                toast.error("লগইন ব্যর্থ হয়েছে"); // Generic catch-all for signIn
            } finally {
                setIsLoading(false);
            }
        } else {
            // Register Logic
            if (password !== confirmPassword) {
                toast.error("পাসওয়ার্ড মিলছে না!");
                setIsLoading(false);
                return;
            }

            try {
                const res = await fetch('/api/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password })
                });

                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.error || 'Registration failed');
                }

                toast.success("অ্যাকাউন্ট তৈরি সফল হয়েছে! এখন লগইন করুন।");
                setActiveTab('login');
            } catch (error: any) {
                toast.error(error.message || "রেজিস্ট্রেশন ব্যর্থ হয়েছে");
            } finally {
                setIsLoading(false);
            }
        }
    };

    const loginUser = (user: any) => {
        localStorage.setItem('imageConverterUser', JSON.stringify(user));
        window.dispatchEvent(new Event('login-success'));
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 modal-backdrop" onClick={onClose}></div>
            <div className="bg-white dark:bg-slate-800 rounded-[2rem] shadow-2xl max-w-sm w-full relative z-10 overflow-hidden animate-enter border dark:border-slate-700">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                    <X className="w-6 h-6" />
                </button>

                <div className="p-8">
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-2xl mx-auto flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                            <Lock className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
                            {activeTab === 'login' ? 'স্বাগতম' : 'নতুন অ্যাকাউন্ট'}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">এগিয়ে যেতে লগিন অথবা রেজিস্টার করুন</p>
                    </div>

                    <div className="flex bg-slate-100 dark:bg-slate-700/50 p-1 rounded-xl mb-6">
                        <button
                            onClick={() => setActiveTab('login')}
                            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'login'
                                ? "bg-white dark:bg-slate-600 text-blue-600 dark:text-white shadow-sm"
                                : "text-slate-500 dark:text-slate-400 hover:text-slate-700"
                                }`}
                        >
                            লগিন
                        </button>
                        <button
                            onClick={() => setActiveTab('register')}
                            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'register'
                                ? "bg-white dark:bg-slate-600 text-blue-600 dark:text-white shadow-sm"
                                : "text-slate-500 dark:text-slate-400 hover:text-slate-700"
                                }`}
                        >
                            রেজিস্টার
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {activeTab === 'register' && (
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 ml-1">আপনার নাম</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 ml-1">ইমেইল</label>
                            <input
                                type="email"
                                required
                                className="input-field"
                                placeholder="hello@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 ml-1">পাসওয়ার্ড</label>
                            <input
                                type="password"
                                required
                                className="input-field"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {activeTab === 'register' && (
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 ml-1">পাসওয়ার্ড নিশ্চিত করুন</label>
                                <input
                                    type="password"
                                    required
                                    className="input-field"
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3.5 btn-primary text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed">
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>{activeTab === 'login' ? 'লগিন করুন' : 'অ্যাকাউন্ট খুলুন'}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>


                </div>
            </div>
        </div>
    );
}
