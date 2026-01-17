import { Search } from "lucide-react";
import connectDB from "@/lib/db";
import User from "@/models/User";
import UserTable from "@/components/admin/UserTable";

export const dynamic = 'force-dynamic';

async function getUsers() {
    await connectDB();
    const users = await User.find().sort({ createdAt: -1 });
    // Convert to plain objects to avoid serialization issues with Mongoose docs in Client Components
    return JSON.parse(JSON.stringify(users));
}

export default async function UsersPage() {
    const users = await getUsers();

    return (
        <div className="space-y-6 animate-enter">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Users Management</h1>
                    <p className="text-slate-500 dark:text-slate-400">Total {users.length} registered users</p>
                </div>

                {/* Search Bar (Client Side Filter placeholder) */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search users..."
                        className="pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:ring-2 focus:ring-blue-500 outline-none w-full sm:w-64"
                    />
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 min-h-[300px]">
                <div className="">
                    <UserTable users={users} />
                </div>
            </div>
        </div>
    );
}
