import type { ReactNode } from "react";
import type { CellRenderParams } from "@omnigrid/react";
import type { UserRow } from "../data/types";

export function NotesRenderer({ value }: CellRenderParams<UserRow>): ReactNode {
    const notes = value as string;
    if (!notes) return <span className="text-slate-400 dark:text-slate-500">—</span>;
    return (
        <span className="text-slate-600 dark:text-slate-400 max-w-[200px] truncate block" title={notes}>
            {notes}
        </span>
    );
}
