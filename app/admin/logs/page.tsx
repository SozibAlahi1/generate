import { Activity, FileIcon, Search, Clock } from "lucide-react";
import connectDB from "@/lib/db";
import ActivityLog from "@/models/ActivityLog";
import User from "@/models/User";

export const dynamic = 'force-dynamic';

async function getLogs() {
    await connectDB();
    // Populate user details if available
    const logs = await ActivityLog.find()
        .populate('userId', 'name email')
        .sort({ createdAt: -1 })
        .limit(100);
    return logs;
}

export default async function LogsPage() {
    const logs = await getLogs();

    return (
        <div className="space-y-6 animate-enter">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Activity Logs</h1>
                <p className="text-slate-500 dark:text-slate-400">Recent file conversions and system events</p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Action</th>
                                <th className="px-6 py-4">Details</th>
                                <th className="px-6 py-4">Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {logs.map((log: any) => (
                                <tr key={log._id} className="hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                                    <td className="px-6 py-4">
                                        {log.userId ? (
                                            <div>
                                                <p className="font-bold text-slate-900 dark:text-white">{log.userId.name}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{log.userId.email}</p>
                                            </div>
                                        ) : (
                                            <span className="text-xs italic text-slate-400">Anonymous User</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md w-fit">
                                            <Activity className="w-3 h-3" /> {log.action || 'Convert'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <FileIcon className="w-4 h-4 text-slate-400" />
                                            <div>
                                                <p className="text-slate-700 dark:text-slate-300 font-medium">{log.fileName || 'Unknown File'}</p>
                                                {log.fileSize && (
                                                    <p className="text-xs text-slate-500">{(log.fileSize / 1024).toFixed(1)} KB • {log.format}</p>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {new Date(log.createdAt).toLocaleString()}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {logs.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                                        No logs found yet. Start converting images!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
