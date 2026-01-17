"use client";

import { useState, useEffect } from "react";
import { Save, Shield, AlertTriangle, Zap, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function AdminSettings() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [config, setConfig] = useState({
        freeLimit: 5,
        premiumLimit: 1000,
        dailyLimit: 5, // Legacy
        maintenanceMode: false,
        announcement: ""
    });

    useEffect(() => {
        fetch("/api/config")
            .then(res => res.json())
            .then(data => {
                setConfig({
                    freeLimit: data.freeLimit || 5,
                    premiumLimit: data.premiumLimit || 1000,
                    dailyLimit: data.dailyLimit || 5,
                    maintenanceMode: data.maintenanceMode || false,
                    announcement: data.announcement || ""
                });
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch("/api/config", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(config)
            });
            if (res.ok) {
                toast.success("Settings Saved Successfully!");
            } else {
                toast.error("Failed to save settings");
            }
        } catch (error) {
            toast.error("Error saving settings");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading settings...</div>;

    return (
        <div className="space-y-6 animate-enter max-w-4xl">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">System Configuration</h1>
                <p className="text-slate-500 dark:text-slate-400">Manage global settings for the application</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Limits Section */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-700">
                        <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                            <Zap className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Usage Limits</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                                Free User Batch Limit
                            </label>
                            <input
                                type="number"
                                value={config.freeLimit ?? 5}
                                onChange={(e) => setConfig({ ...config, freeLimit: parseInt(e.target.value) })}
                                className="input-field w-full"
                            />
                            <p className="text-xs text-slate-400 mt-2">
                                Max files a free user can convert at once.
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                                Premium User Batch Limit
                            </label>
                            <input
                                type="number"
                                value={config.premiumLimit ?? 1000}
                                onChange={(e) => setConfig({ ...config, premiumLimit: parseInt(e.target.value) })}
                                className="input-field w-full"
                            />
                            <p className="text-xs text-slate-400 mt-2">
                                Max files a premium user can convert at once.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Maintenance Section */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-700">
                        <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg text-amber-600 dark:text-amber-400">
                            <AlertTriangle className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Emergency Controls</h3>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">Maintenance Mode</h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Temporarily disable the service for all non-admin users.
                            </p>
                        </div>

                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={config.maintenanceMode}
                                onChange={(e) => setConfig({ ...config, maintenanceMode: e.target.checked })}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                </div>

                {/* Announcements */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-700">
                        <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600 dark:text-purple-400">
                            <MessageSquare className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Global Announcement</h3>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                            Banner Message (Optional)
                        </label>
                        <input
                            type="text"
                            value={config.announcement}
                            onChange={(e) => setConfig({ ...config, announcement: e.target.value })}
                            className="input-field w-full"
                            placeholder="e.g. Server maintenance scheduled for Sunday..."
                        />
                    </div>
                </div>


                <button
                    type="submit"
                    disabled={saving}
                    className="btn-primary px-8 py-3 rounded-xl text-white font-bold shadow-lg shadow-blue-500/30 flex items-center gap-2"
                >
                    <Save className="w-5 h-5" />
                    {saving ? "Saving..." : "Save Configuration"}
                </button>

            </form>
        </div>
    );
}
