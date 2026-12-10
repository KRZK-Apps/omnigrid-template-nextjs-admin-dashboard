import type { ColumnDef } from "@omnigrid/react";
import type { UserRow } from "../data/types";
import { RowActionsMenu } from "../components/RowActionsMenu";
import type { UserRowAction } from "../components/RowActionsMenu";
import {
    StatusBadgeRenderer,
    RoleBadgeRenderer,
    AvatarRenderer,
    StorageBarRenderer,
    LoginCountRenderer,
    TwoFactorRenderer,
    UserTooltipRenderer,
    DateRenderer,
    DepartmentRenderer,
} from "../renderers";

export function createUserColumns(onRowAction: (action: UserRowAction, user: UserRow) => void): ColumnDef<UserRow>[] {
    return [
        {
            id: "avatar",
            header: "User",
            field: "avatarUrl",
            width: 280,
            minWidth: 220,
            cellRenderer: AvatarRenderer,
            cellTooltipRenderer: UserTooltipRenderer,
            pinned: "left",
        },
        {
            id: "role",
            header: "Role",
            field: "role",
            width: 120,
            minWidth: 100,
            filterType: "set",
            cellRenderer: RoleBadgeRenderer,
        },
        {
            id: "department",
            header: "Department",
            field: "department",
            width: 140,
            minWidth: 120,
            filterType: "set",
            cellRenderer: DepartmentRenderer,
        },
        {
            id: "hireDate",
            header: "Hire Date",
            field: "hireDate",
            width: 130,
            minWidth: 100,
            cellRenderer: DateRenderer,
            align: "center",
        },
        {
            id: "lastLogin",
            header: "Last Login",
            field: "lastLogin",
            width: 130,
            minWidth: 100,
            cellRenderer: DateRenderer,
            align: "center",
        },
        {
            id: "loginCount",
            header: "Logins",
            field: "loginCount",
            width: 100,
            minWidth: 70,
            cellRenderer: LoginCountRenderer,
            align: "center",
        },
        {
            id: "twoFactor",
            header: "2FA",
            field: "isTwoFactorEnabled",
            width: 100,
            minWidth: 80,
            cellRenderer: TwoFactorRenderer,
            align: "center",
            dataType: "boolean",
            filterType: "set",
            // Set-filter choices are stringified; numeric booleans remain comparable to this boolean column.
            filterOptions: [
                { label: "Enabled", value: 1 },
                { label: "Disabled", value: 0 },
            ],
        },
        {
            id: "storage",
            header: "Storage",
            field: "storageUsedMB",
            width: 180,
            minWidth: 150,
            filterable: false,
            cellRenderer: StorageBarRenderer,
        },
        {
            id: "notes",
            header: "Notes",
            field: "notes",
            minWidth: 300,
            sortable: false,
        },
        {
            id: "status",
            header: "Status",
            field: "status",
            width: 110,
            minWidth: 90,
            pinned: "right",
            filterType: "set",
            cellRenderer: StatusBadgeRenderer,
        },
        {
            id: "actions",
            header: "",
            width: 28,
            pinned: "right",
            movable: false,
            resizable: false,
            sortable: false,
            searchable: false,
            stopRowClick: true,
            filterable: false,
            cellLayout: "flush",
            align: "center",
            cellRenderer: ({ data }) => <RowActionsMenu user={data} onAction={onRowAction} />,
        },
    ];
}

export const defaultColumnDef = {
    movable: true,
    resizable: true,
    sortable: true,
} as const;
