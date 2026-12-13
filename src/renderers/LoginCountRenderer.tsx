import type { ReactNode } from "react";
import type { CellRenderParams } from "@omnigrid/react";
import type { UserRow } from "../data/types";

export function LoginCountRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    const count = value as number;
    if (count === 0) return <span className="text-slate-400 dark:text-slate-500">Never</span>;
    if (count < 10) return <span className="text-amber-600 dark:text-amber-400">{count}</span>;
    if (count < 100) return <span className="text-blue-600 dark:text-blue-400">{count}</span>;
    return <span className="text-emerald-600 dark:text-emerald-400 font-medium">{count.toLocaleString()}</span>;
}
