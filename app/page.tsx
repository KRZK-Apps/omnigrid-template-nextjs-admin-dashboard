"use client";

import { OmniGrid } from "@omnigrid/react";
import { SelectionPlugin } from "@omnigrid/selection-plugin";
import { SortingPlugin } from "@omnigrid/sorting-plugin";
import { PaginationPlugin } from "@omnigrid/pagination-plugin";
import { QuickFilterPlugin } from "@omnigrid/quick-filter-plugin";

const data = [
    { id: 1, name: "Alice", email: "alice@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Bob", email: "bob@example.com", role: "Editor", status: "Active" },
    { id: 3, name: "Carol", email: "carol@example.com", role: "Viewer", status: "Inactive" },
];

const columns = [
  { id: "id", field: "id", header: "ID" },
  { id: "name", field: "name", header: "Name" },
  { id: "email", field: "email", header: "Email" },
  { id: "role", field: "role", header: "Role" },
  { id: "status", field: "status", header: "Status" },
];

export default function Dashboard() {
    return (
        <main className="p-8">
            <h1 className="mb-4 text-2xl font-bold">Admin Dashboard</h1>
            <div className="h-150">
                <OmniGrid
                    data={data}
                    columns={columns}
                    sizingMode="fill"
                    plugins={[
                        new SelectionPlugin(),
                        new SortingPlugin(),
                        new PaginationPlugin({ pageSize: 10 }),
                        new QuickFilterPlugin(),
                    ]}
                />
            </div>
        </main>
    );
}
