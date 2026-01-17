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

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-800 dark:text-slate-100">
            {/* Sidebar */}
            <aside className="w-64 fixed inset-y-0 left-0 z-50 bg-white dark:bg-[#0f172a] border-r border-slate-200 dark:border-slate-800 shadow-xl hidden lg:block">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                    <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Admin Panel
                    </h2>
                </div>

                <nav className="p-4 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium">
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </Link>
                    <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors">
                        <Users className="w-5 h-5" />
                        Users Management
                    </Link>
                    <Link href="/admin/logs" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors">
                        <Activity className="w-5 h-5" />
                        Activity Logs
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors">
                        <Settings className="w-5 h-5" />
                        Settings
                    </Link>
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors">
                        <Home className="w-5 h-5" />
                        Back to Home
                    </Link>
                </div>
            </aside>

            {/* Mobile Header (TODO: Add mobile menu toggle) */}

            {/* Main Content */}
            <main className="flex-1 lg:ml-64 p-8">
                {children}
            </main>
        </div>
    );
}
