"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import AuthModal from "@/components/AuthModal";

import { usePathname } from "next/navigation";

export default function GlobalLayout({ children }: { children: React.ReactNode }) {
    const [showAuthModal, setShowAuthModal] = useState(false);
    const pathname = usePathname();
    const isAdmin = pathname?.startsWith('/admin');

    useEffect(() => {
        const handleAuthModal = () => setShowAuthModal(true);
        window.addEventListener('open-auth-modal', handleAuthModal);
        return () => window.removeEventListener('open-auth-modal', handleAuthModal);
    }, []);

    if (isAdmin) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-grow">
                {children}
            </div>
            <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
        </div>
    );
}
