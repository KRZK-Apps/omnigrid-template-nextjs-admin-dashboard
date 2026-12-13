import type { ReactNode } from "react";
import type { CellRenderParams } from "@omnigrid/react";
import type { UserRow } from "../data/types";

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
