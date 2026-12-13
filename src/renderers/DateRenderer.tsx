import type { ReactNode } from "react";
import type { CellRenderParams } from "@omnigrid/react";
import type { UserRow } from "../data/types";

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
