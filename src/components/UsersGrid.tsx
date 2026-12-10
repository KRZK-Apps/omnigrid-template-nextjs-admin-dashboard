"use client";

import { useMemo } from "react";
import { OmniGrid } from "@omnigrid/react";
import type { ColumnDef } from "@omnigrid/react";
import type { SelectionState, UserRow } from "../data/types";
import { createUserColumns, defaultColumnDef } from "../columns";
import { SelectionPlugin } from "@omnigrid/selection-plugin";
import { SortingPlugin } from "@omnigrid/sorting-plugin";
import { QuickFilterPlugin } from "@omnigrid/quick-filter-plugin";
import { ColumnFilterPlugin } from "@omnigrid/column-filter-plugin";
import { ColumnReorderPlugin } from "@omnigrid/column-reorder-plugin";
import { ResizePlugin } from "@omnigrid/resize-plugin";
import type { UserRowAction } from "./RowActionsMenu";

export interface UsersGridProps {
    data: UserRow[];
    isLoading?: boolean;
    onSelectionChange?: (selectedRows: UserRow[]) => void;
    onRowAction: (action: UserRowAction, user: UserRow) => void;
}

export function UsersGrid({ data, isLoading = false, onSelectionChange, onRowAction }: UsersGridProps) {
    const columns: ColumnDef<UserRow>[] = useMemo(() => createUserColumns(onRowAction), [onRowAction]);
    const selection = useMemo(
        () =>
            new SelectionPlugin<UserRow>({
                mode: "multiple",
                onSelectionChange: (state: SelectionState<UserRow>) => {
                    onSelectionChange?.(state.selectedRows);
                },
                showRowCheckboxes: true,
                showHeaderCheckbox: true,
            }),
        [onSelectionChange],
    );

    const sorting = useMemo(() => new SortingPlugin<UserRow>(), []);

    const quickFilter = useMemo(
        () =>
            new QuickFilterPlugin<UserRow>({
                placeholder: "Search users...",
                debounceMs: 150,
            }),
        [],
    );

    const columnFilter = useMemo(
        () =>
            new ColumnFilterPlugin<UserRow>(),
        [],
    );

    const columnReorder = useMemo(() => new ColumnReorderPlugin<UserRow>(), []);

    const resize = useMemo(() => new ResizePlugin<UserRow>(), []);

    const plugins = useMemo(() => [selection, sorting, quickFilter, columnFilter, columnReorder, resize], [selection, sorting, quickFilter, columnFilter, columnReorder, resize]);

    return (
        <OmniGrid<UserRow>
            columns={columns}
            defaultColumnDef={defaultColumnDef}
            data={data}
            loading={isLoading}
            rowHeight={48}
            getRowId={(row) => row.id}
            animateRows
            plugins={plugins}
        />
    );
}
