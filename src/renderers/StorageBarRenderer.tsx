import type { ReactNode } from "react";
import type { CellRenderParams } from "@omnigrid/react";
import type { UserRow } from "../data/types";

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
