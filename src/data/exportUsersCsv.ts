import type { UserRow } from "./types";

interface CsvColumn {
    header: string;
    key: keyof UserRow;
}

const csvColumns: CsvColumn[] = [
    { header: "ID", key: "id" },
    { header: "First Name", key: "firstName" },
    { header: "Last Name", key: "lastName" },
    { header: "Email", key: "email" },
    { header: "Role", key: "role" },
    { header: "Status", key: "status" },
    { header: "Department", key: "department" },
    { header: "Hire Date", key: "hireDate" },
    { header: "Last Login", key: "lastLogin" },
    { header: "Login Count", key: "loginCount" },
    { header: "Two-Factor Enabled", key: "isTwoFactorEnabled" },
    { header: "Storage Used (MB)", key: "storageUsedMB" },
    { header: "Storage Limit (MB)", key: "storageLimitMB" },
    { header: "Notes", key: "notes" },
    { header: "Status", key: "status" },
];

function escapeCsvField(value: UserRow[keyof UserRow]): string {
    return `"${String(value).replace(/"/g, '""')}"`;
}

export function downloadSelectedUsersCsv(users: UserRow[]): void {
    const header: string = csvColumns.map((column: CsvColumn) => escapeCsvField(column.header)).join(",");
    const records: string[] = users.map((user: UserRow) => csvColumns.map((column: CsvColumn) => escapeCsvField(user[column.key])).join(","));
    const csvContent: string = `\uFEFF${[header, ...records].join("\r\n")}`;
    const csvBlob: Blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const downloadUrl: string = URL.createObjectURL(csvBlob);
    const downloadLink: HTMLAnchorElement = document.createElement("a");

    downloadLink.href = downloadUrl;
    downloadLink.download = "selected-users.csv";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout((): void => URL.revokeObjectURL(downloadUrl), 1000);
}
