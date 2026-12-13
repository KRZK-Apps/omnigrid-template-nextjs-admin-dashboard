import type { ReactNode } from "react";
import type { CellRenderParams } from "@omnigrid/react";
import type { UserRow } from "../data/types";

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
