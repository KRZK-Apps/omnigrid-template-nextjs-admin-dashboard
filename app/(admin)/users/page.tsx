import { DashboardGrid } from "@/src/components";

export default function UsersPage() {
    return (
        <>
            <header>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Users</h1>
                <p className="mt-1 text-slate-600 dark:text-slate-400">Browse, filter, sort, select, and resize user records.</p>
            </header>
            <div className="min-h-0 flex-1">
                <DashboardGrid />
            </div>
        </>
    );
}
