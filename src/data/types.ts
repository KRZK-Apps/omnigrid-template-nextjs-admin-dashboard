export type UserRole = "Admin" | "Editor" | "Viewer" | "Manager" | "Developer";
export type UserStatus = "Active" | "Inactive" | "Pending" | "Suspended";
export type Department = "Engineering" | "Marketing" | "Sales" | "HR" | "Finance" | "Operations" | "Design";

export interface UserRow {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    department: Department;
    hireDate: string;
    lastLogin: string;
    loginCount: number;
    avatarUrl: string;
    isTwoFactorEnabled: boolean;
    storageUsedMB: number;
    storageLimitMB: number;
    notes: string;
}

export interface DashboardStats {
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
    pendingUsers: number;
    totalStorageUsedGB: number;
}

export type { SelectionState } from "@omnigrid/selection-plugin";