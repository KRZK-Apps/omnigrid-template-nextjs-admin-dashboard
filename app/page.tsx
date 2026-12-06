"use client";

import { Omnigrid } from "@omnigrid/react";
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
  { field: "id", header: "ID" },
  { field: "name", header: "Name" },
  { field: "email", header: "Email" },
  { field: "role", header: "Role" },
  { field: "status", header: "Status" },
];

export default function Dashboard() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <Omnigrid
        data={data}
        columns={columns}
        plugins={[
          new SelectionPlugin(),
          new SortingPlugin(),
          new PaginationPlugin({ pageSize: 10 }),
          new QuickFilterPlugin(),
        ]}
      />
    </main>
  );
}
