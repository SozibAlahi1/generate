"use client";

import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Users, Activity, LogOut, Home, Settings } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();
    const router = useRouter();
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (status === "loading") return;

        if (status === "unauthenticated") {
            if (pathname !== "/admin/login") {
                router.push("/admin/login");
            }
        } else if (status === "authenticated") {
            // @ts-ignore
            if (session?.user?.role !== "admin") {
                router.push("/");
            } else if (pathname === "/admin/login") {
                // If already logged in as admin and trying to visit login page, send to dashboard
                router.push("/admin");
            }
        }
    }, [status, session, router, pathname]);

    if (!mounted || status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#020617]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    // Special case for login page: render full screen without sidebar
    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    // @ts-ignore
    if (session?.user?.role !== "admin" && status === "authenticated") return null;

    // If not authenticated (and not on login page setup above), we returned null; 
    // actually above logic handles redirect, but we return null to prevent flash
    if (status === "unauthenticated") return null;

    const toggleSidebar = () => {
        const sidebar = document.getElementById("admin-sidebar");
        const overlay = document.getElementById("mobile-overlay");

        if (sidebar && overlay) {
            sidebar.classList.toggle("-translate-x-full");
            overlay.classList.toggle("hidden");
        }
    };

    const isActive = (path: string) => pathname === path;
    const linkClasses = (path: string) => `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${isActive(path)
        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
        }`;

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-800 dark:text-slate-100 font-sans">
            {/* Mobile Overlay */}
            <div
                id="mobile-overlay"
                className="fixed inset-0 bg-black/50 z-40 hidden lg:hidden backdrop-blur-sm transition-opacity"
                onClick={toggleSidebar}
            ></div>

            {/* Sidebar */}
            <aside id="admin-sidebar" className="w-64 fixed inset-y-0 left-0 z-50 bg-white dark:bg-[#0f172a] border-r border-slate-200 dark:border-slate-800 shadow-xl transform -translate-x-full lg:translate-x-0 transition-transform duration-300 ease-in-out flex flex-col">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Admin Panel
                        </h2>
                        <p className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mt-1">Elite Converter</p>
                    </div>

                    {/* Close for mobile */}
                    <button onClick={toggleSidebar} className="lg:hidden p-2 text-slate-400 hover:text-red-500 rounded-lg bg-slate-50 dark:bg-slate-800">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                    </button>
                </div>

                <nav className="p-4 space-y-2 flex-grow overflow-y-auto">
                    <Link href="/admin" className={linkClasses("/admin")} onClick={toggleSidebar}>
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </Link>
                    <Link href="/admin/users" className={linkClasses("/admin/users")} onClick={toggleSidebar}>
                        <Users className="w-5 h-5" />
                        Users Management
                    </Link>
                    <Link href="/admin/logs" className={linkClasses("/admin/logs")} onClick={toggleSidebar}>
                        <Activity className="w-5 h-5" />
                        Activity Logs
                    </Link>
                    <Link href="/admin/settings" className={linkClasses("/admin/settings")} onClick={toggleSidebar}>
                        <Settings className="w-5 h-5" />
                        Settings
                    </Link>
                </nav>

                <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors">
                        <Home className="w-5 h-5" />
                        Back to Home
                    </Link>
                    <div className="px-4 py-3">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                                {session?.user?.name?.charAt(0).toUpperCase() || "A"}
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-bold truncate dark:text-white">{session?.user?.name || "Admin"}</p>
                                <p className="text-xs text-slate-500 truncate">{session?.user?.email}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">

                {/* Top Header */}
                <header className="sticky top-0 z-30 bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 h-16 px-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={toggleSidebar} className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                        </button>
                        <h1 className="text-lg font-bold text-slate-700 dark:text-white hidden sm:block">
                            Dashboard
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-full border border-blue-100 dark:border-blue-900">
                            v2.0 PRO
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}
