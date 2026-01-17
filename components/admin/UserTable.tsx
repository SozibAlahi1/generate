"use client";

import { useState } from "react";
import { MoreVertical, Shield, Ban, CheckCircle, Trash2, UserCog, User as UserIcon, Crown } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import ConfirmModal from "./ConfirmModal";
export default function UserTable({ users }: { users: any[] }) {
    const router = useRouter();
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [confirmConfig, setConfirmConfig] = useState({
        userId: "",
        action: "",
        title: "",
        message: "",
        color: "blue" as "blue" | "red" | "amber" | "emerald",
        btnText: ""
    });

    // Helper to open modal with correct text
    const initiateAction = (userId: string, action: string, userName: string) => {
        let config = {
            userId,
            action,
            title: "Are you sure?",
            message: "This action cannot be undone.",
            color: "blue" as "blue" | "red" | "amber" | "emerald",
            btnText: "Confirm"
        };

        if (action === 'delete') {
            config.title = "Delete User?";
            config.message = `Are you sure you want to permanently delete ${userName}? All their data will be lost.`;
            config.color = "red";
            config.btnText = "Delete User";
        } else if (action === 'block') {
            config.title = "Block User?";
            config.message = `Block ${userName} from accessing the platform?`;
            config.color = "amber";
            config.btnText = "Block Access";
        } else if (action === 'unblock') {
            config.title = "Unblock User?";
            config.message = `Restore access for ${userName}?`;
            config.color = "emerald";
            config.btnText = "Unblock";
        } else if (action === 'promote') {
            config.title = "Make Admin?";
            config.message = `Grant Admin privileges to ${userName}?`;
            config.color = "blue";
            config.btnText = "Promote";
        } else if (action === 'demote') {
            config.title = "Revoke Admin?";
            config.message = `Remove Admin privileges from ${userName}?`;
            config.color = "red";
        } else if (action === 'demote') {
            config.title = "Revoke Admin?";
            config.message = `Remove Admin privileges from ${userName}?`;
            config.color = "red";
            config.btnText = "Revoke";
        } else if (action === 'premium') {
            config.title = "Grant Premium?";
            config.message = `Give Premium Subscription to ${userName}?`;
            config.color = "amber";
            config.btnText = "Grant Premium";
        } else if (action === 'revoke_premium') {
            config.title = "Revoke Premium?";
            config.message = `Remove Premium Subscription from ${userName}?`;
            config.color = "red";
            config.btnText = "Revoke Premium";
        }

        setConfirmConfig(config);
        setConfirmOpen(true);
        setOpenMenuId(null); // Close dropdown
    };

    const executeAction = async () => {
        const { userId, action } = confirmConfig;

        setActionLoading(userId);
        const loadingToast = toast.loading("Processing...");

        try {
            if (action === 'delete') {
                await fetch(`/api/admin/users?id=${userId}`, { method: 'DELETE' });
            } else {
                await fetch('/api/admin/users', {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId, action })
                });
            }
            toast.dismiss(loadingToast);
            toast.success("Action completed successfully!");
            router.refresh();
        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error("Action failed. Please try again.");
        } finally {
            setActionLoading(null);
            setConfirmOpen(false);
        }
    };

    return (
        <div className="relative">
            {/* Confirmation Modal */}
            <ConfirmModal
                isOpen={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                onConfirm={executeAction}
                title={confirmConfig.title}
                message={confirmConfig.message}
                confirmText={confirmConfig.btnText}
                confirmColor={confirmConfig.color}
                isLoading={!!actionLoading} // Keep modal open while loading
            />

            {/* Backdrop for click outside */}
            {openMenuId && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setOpenMenuId(null)}
                />
            )}

            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">
                    <tr>
                        <th className="px-6 py-4">Name / Email</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Joined</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {users.map((user: any) => (
                        <tr key={user._id} className="hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                            <td className="px-6 py-4">
                                <div>
                                    <p className="font-bold text-slate-900 dark:text-white">{user.name}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                {user.role === 'admin' ? (
                                    <span className="flex items-center gap-1 text-xs font-bold text-purple-600 bg-purple-50 dark:bg-purple-900/20 px-2 py-1 rounded-md w-fit">
                                        <Shield className="w-3 h-3" /> Admin
                                    </span>
                                ) : (
                                    <span className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-md w-fit">
                                        User
                                    </span>
                                )}
                                {user.isPremium && (
                                    <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-md w-fit mt-1">
                                        <Crown className="w-3 h-3" /> Premium
                                    </span>
                                )}
                            </td>
                            <td className="px-6 py-4">
                                {user.isBlocked ? (
                                    <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-md w-fit">
                                        <Ban className="w-3 h-3" /> Blocked
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md w-fit">
                                        <CheckCircle className="w-3 h-3" /> Active
                                    </span>
                                )}
                            </td>
                            <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                                {new Date(user.createdAt).toLocaleDateString()}
                            </td>
                            <td className={`px-6 py-4 text-right relative ${openMenuId === user._id ? 'z-50' : ''}`}>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenMenuId(openMenuId === user._id ? null : user._id);
                                    }}
                                    className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors relative z-50"
                                >
                                    <MoreVertical className="w-4 h-4" />
                                </button>

                                {/* Dropdown Menu */}
                                {openMenuId === user._id && (
                                    <div className="absolute right-8 top-8 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 z-50 overflow-hidden text-left animate-enter">
                                        {user.role === 'user' ? (
                                            <button onClick={() => initiateAction(user._id, 'promote', user.name)} className="w-full px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                                                <Shield className="w-4 h-4 text-purple-500" /> Make Admin
                                            </button>
                                        ) : (
                                            <button onClick={() => initiateAction(user._id, 'demote', user.name)} className="w-full px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                                                <UserIcon className="w-4 h-4 text-slate-500" /> Revoke Admin
                                            </button>
                                        )}

                                        {user.isPremium ? (
                                            <button onClick={() => initiateAction(user._id, 'revoke_premium', user.name)} className="w-full px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                                                <Crown className="w-4 h-4 text-slate-400" /> Remove Premium
                                            </button>
                                        ) : (
                                            <button onClick={() => initiateAction(user._id, 'premium', user.name)} className="w-full px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                                                <Crown className="w-4 h-4 text-amber-500" /> Give Premium
                                            </button>
                                        )}

                                        {user.isBlocked ? (
                                            <button onClick={() => initiateAction(user._id, 'unblock', user.name)} className="w-full px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4 text-emerald-500" /> Unblock User
                                            </button>
                                        ) : (
                                            <button onClick={() => initiateAction(user._id, 'block', user.name)} className="w-full px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                                                <Ban className="w-4 h-4 text-amber-500" /> Block User
                                            </button>
                                        )}

                                        <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>

                                        <button onClick={() => initiateAction(user._id, 'delete', user.name)} className="w-full px-4 py-3 text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                                            <Trash2 className="w-4 h-4" /> Delete Account
                                        </button>
                                    </div>
                                )}

                                {/* Loading Overlay for row */}
                                {actionLoading === user._id && (
                                    <div className="absolute inset-0 bg-white/50 dark:bg-slate-900/50 flex items-center justify-center rounded-xl z-50">
                                        <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
