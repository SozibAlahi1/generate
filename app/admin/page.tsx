import { Users, HardDrive, Activity, ArrowUpRight } from "lucide-react";
import connectDB from "@/lib/db";
import User from "@/models/User";
import ActivityLog from "@/models/ActivityLog";

// Force dynamic to ensure fresh data on load
export const dynamic = 'force-dynamic';

async function getStats() {
    await connectDB();
    const totalUsers = await User.countDocuments();
    const totalConversions = await ActivityLog.countDocuments(); // Assuming we log this
    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5);

    return { totalUsers, totalConversions, recentUsers };
}

export default async function AdminDashboard() {
    const { totalUsers, totalConversions, recentUsers } = await getStats();

    return (
        <div className="space-y-8 animate-enter">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Dashboard Overview</h1>
                <p className="text-slate-500 dark:text-slate-400">Welcome back, Admin. Here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                            <Users className="w-6 h-6" />
                        </div>
                        <span className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">
                            <ArrowUpRight className="w-3 h-3 mr-1" /> +12%
                        </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Users</p>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{totalUsers}</h3>
                </div>

                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400">
                            <Activity className="w-6 h-6" />
                        </div>
                    </div>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Conversions</p>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{totalConversions}</h3>
                </div>

                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-amber-600 dark:text-amber-400">
                            <HardDrive className="w-6 h-6" />
                        </div>
                    </div>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Storage Saved</p>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">2.4 GB</h3>
                </div>
            </div>

            {/* Recent Users */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Registrations</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Email</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {recentUsers.map((user: any) => (
                                <tr key={user._id} className="hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{user.name}</td>
                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{user.email}</td>
                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{new Date(user.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                            Active
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {recentUsers.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-slate-500">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
