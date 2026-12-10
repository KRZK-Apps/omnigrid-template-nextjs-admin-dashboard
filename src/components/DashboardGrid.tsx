"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { UsersGrid } from "./UsersGrid";
import { RowActionDialog } from "./RowActionDialog";
import type { UserRowAction } from "./RowActionsMenu";
import { calculateStats, generateUsers } from "../data";
import { downloadSelectedUsersCsv } from "../data/exportUsersCsv";
import type { UserRow } from "../data/types";

interface SelectedRowAction {
    action: UserRowAction;
    user: UserRow;
}

export function DashboardGrid() {
    const [data, setData] = useState<UserRow[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedRows, setSelectedRows] = useState<UserRow[]>([]);
    const [selectedRowAction, setSelectedRowAction] = useState<SelectedRowAction | null>(null);

    useEffect(() => {
        let mounted = true;
        generateUsers(100000).then(({ data: users, isLoading: loading }) => {
            if (mounted) {
                setData(users);
                setIsLoading(loading);
            }
        });
        return () => {
            mounted = false;
        };
    }, []);

    const stats = useMemo(() => calculateStats(data), [data]);
    const handleRowAction = useCallback((action: UserRowAction, user: UserRow): void => {
        setSelectedRowAction({ action, user });
    }, []);
    const closeRowActionDialog = useCallback((): void => setSelectedRowAction(null), []);

    return (
        <div className="flex flex-col h-full min-h-0">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4 p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
                <div className="flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span>{stats.activeUsers} Active</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-400" />
                        <span>{stats.inactiveUsers} Inactive</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                        <span>{stats.pendingUsers} Pending</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="font-medium">{stats.totalStorageUsedGB} GB</span>
                        <span>used</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-medium">{selectedRows.length}</span> selected
                    </div>
                    <button
                        type="button"
                        onClick={() => downloadSelectedUsersCsv(selectedRows)}
                        disabled={selectedRows.length === 0}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                        aria-label="Export selected users as CSV"
                        title="Export selected users as CSV"
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v12m0 0l-4-4m4 4l4-4M5 17v4h14v-4" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="grid-scrollbars flex-1 min-h-0 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-white dark:bg-slate-950">
                <UsersGrid data={data} isLoading={isLoading} onSelectionChange={setSelectedRows} onRowAction={handleRowAction} />
            </div>
            {selectedRowAction && (
                <RowActionDialog
                    action={selectedRowAction.action}
                    user={selectedRowAction.user}
                    onClose={closeRowActionDialog}
                />
            )}
        </div>
    );
}
