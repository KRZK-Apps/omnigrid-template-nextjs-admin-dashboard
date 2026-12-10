import type { ReactNode } from "react";
import type { CellRenderParams } from "@omnigrid/react";
import type { UserRow, UserStatus, UserRole } from "../data/types";

export function StatusBadgeRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    const status = value as UserStatus;
    const styles: Record<UserStatus, { bg: string; text: string; dot: string }> = {
        Active: { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-300", dot: "bg-emerald-500" },
        Inactive: { bg: "bg-slate-100 dark:bg-slate-800", text: "text-slate-600 dark:text-slate-400", dot: "bg-slate-400" },
        Pending: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-300", dot: "bg-amber-500" },
        Suspended: { bg: "bg-rose-100 dark:bg-rose-900/30", text: "text-rose-700 dark:text-rose-300", dot: "bg-rose-500" },
    };
    const s = styles[status] || styles.Inactive;

    return (
        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
            {status}
        </span>
    );
}

export function RoleBadgeRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    const role = value as UserRole;
    const styles: Record<UserRole, { bg: string; text: string }> = {
        Admin: { bg: "bg-violet-100 dark:bg-violet-900/30", text: "text-violet-700 dark:text-violet-300" },
        Manager: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-300" },
        Developer: { bg: "bg-indigo-100 dark:bg-indigo-900/30", text: "text-indigo-700 dark:text-indigo-300" },
        Editor: { bg: "bg-cyan-100 dark:bg-cyan-900/30", text: "text-cyan-700 dark:text-cyan-300" },
        Viewer: { bg: "bg-slate-100 dark:bg-slate-800", text: "text-slate-600 dark:text-slate-400" },
    };
    const s = styles[role] || styles.Viewer;

    return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>{role}</span>;
}

export function AvatarRenderer({ value, data }: CellRenderParams<UserRow>): ReactNode {
    const avatarUrl = data?.avatarUrl;
    const firstName = data?.firstName;
    const lastName = data?.lastName;
    const email = data?.email;

    return (
        <div className="flex items-center gap-3">
            {avatarUrl ? (
                <img src={avatarUrl} alt="" className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800" />
            ) : (
                <div className="w-8 h-8 rounded-full bg-mint flex items-center justify-center text-white font-medium text-sm">
                    {firstName?.[0]}
                    {lastName?.[0]}
                </div>
            )}
            <div className="min-w-0">
                <div className="font-medium truncate">
                    {firstName} {lastName}
                </div>
                {"\n"}
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate omnigrid-cell-truncated">{email}</div>
            </div>
        </div>
    );
}

export function UserTooltipRenderer(text: string): ReactNode {
    const lines: string[] = text
        .split(/\r?\n/)
        .map((line: string) => line.trim())
        .filter((line: string) => line.length > 0);

    return (
        <div className="space-y-1">
            {lines.map((line: string, index: number) => (
                <div key={index} className={index === 0 ? "font-medium" : "text-xs text-slate-500 dark:text-slate-400"}>
                    {line}
                </div>
            ))}
        </div>
    );
}

export function StorageBarRenderer({ value, data }: CellRenderParams<UserRow>): ReactNode {
    const used = data?.storageUsedMB ?? 0;
    const limit = data?.storageLimitMB ?? 1;
    const percent = Math.min(100, Math.round((used / limit) * 100));
    const usedGB = (used / 1024).toFixed(2);
    const limitGB = (limit / 1024).toFixed(2);

    let barColor = "bg-emerald-500";
    if (percent >= 90) barColor = "bg-rose-500";
    else if (percent >= 75) barColor = "bg-amber-500";
    else if (percent >= 50) barColor = "bg-blue-500";

    return (
        <div className="w-full min-w-[120px]">
            <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-600 dark:text-slate-400">
                    {usedGB} / {limitGB} GB
                </span>
                <span className="font-medium">{percent}%</span>
            </div>
            <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className={`${barColor} h-full rounded-full transition-all`} style={{ width: `${percent}%` }} />
            </div>
        </div>
    );
}

export function LoginCountRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    const count = value as number;
    if (count === 0) return <span className="text-slate-400 dark:text-slate-500">Never</span>;
    if (count < 10) return <span className="text-amber-600 dark:text-amber-400">{count}</span>;
    if (count < 100) return <span className="text-blue-600 dark:text-blue-400">{count}</span>;
    return <span className="text-emerald-600 dark:text-emerald-400 font-medium">{count.toLocaleString()}</span>;
}

export function TwoFactorRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    const enabled = value as boolean;
    return (
        <span className="inline-flex items-center gap-1.5">
            <svg className={`w-5 h-5 ${enabled ? "text-emerald-500" : "text-slate-300 dark:text-slate-600"}`} fill="currentColor" viewBox="0 0 20 20">
                <path
                    fillRule="evenodd"
                    d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
                    clipRule="evenodd"
                />
            </svg>
            <span className="text-xs">{enabled ? "Enabled" : "Disabled"}</span>
        </span>
    );
}

export function DateRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    if (!value) return <span className="text-slate-400 dark:text-slate-500">—</span>;
    try {
        const date = new Date(value as string | number | Date);
        return (
            <span className="text-slate-600 dark:text-slate-400">{date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
        );
    } catch {
        return <span className="text-slate-400 dark:text-slate-500">—</span>;
    }
}

export function DepartmentRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    const dept = value as string;
    const colors: Record<string, string> = {
        Engineering: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
        Marketing: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
        Sales: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
        HR: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
        Finance: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300",
        Operations: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
        Design: "bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-300",
    };
    const style = colors[dept] || "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";

    return <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${style}`}>{dept}</span>;
}

export function NotesRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    const notes = value as string;
    if (!notes) return <span className="text-slate-400 dark:text-slate-500">—</span>;
    return (
        <span className="text-slate-600 dark:text-slate-400 max-w-[200px] truncate block" title={notes}>
            {notes}
        </span>
    );
}
