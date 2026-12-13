import type { ReactNode } from "react";
import type { CellRenderParams } from "@omnigrid/react";
import type { UserRow } from "../data/types";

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
