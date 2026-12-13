# OmniGrid Admin Dashboard

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Powered by OmniGrid](https://img.shields.io/badge/Powered%20by-OmniGrid-10b981)](https://omnigrid.cc)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)


A Next.js admin application starter featuring OmniGrid and MIT-licensed plugins.

- [Template repository](https://github.com/KRZK-Apps/omnigrid-template-nextjs-admin-dashboard)
- [OmniGrid repository](https://github.com/KRZK-Apps/omnigrid)
- [OmniGrid website](https://omnigrid.cc)

![OmniGrid admin dashboard template UI](docs/images/omnigrid-admin-dashboard.png)

---

## ✨ Key Highlights

- **Extreme Scalability (100k+ Rows):** 2D DOM virtualization out of the box. Constant DOM node count ensures smooth scrolling and instant render times even on massive datasets.
- **Modern Next.js 15 App Router:** Clean separation of concerns with Route Groups `(admin)` for shared persistent layouts, client-side data grids, and fast server rendering.
- **Full Plugin Architecture (MIT):** Includes Selection, Sorting, Quick Filter, Column Reorder, and Resize plugins with zero enterprise licensing restrictions.
- **Custom React Cell Renderers:** Real-world examples of two-line avatar cells, colored role/status badges, and pinned action menus.
- **Ultra-lightweight (~33 kB gzip):** Less than 1/10th the transfer size of AG Grid Community (~320 kB) and 1/25th of AG Grid Enterprise.
- **Clean TypeScript Setup:** Fully typed column definitions, custom cell components, and mock data generators.

---

## 🧩 Grid Capabilities Demonstrated

| Feature | Plugin / Implementation | Description |
|---|---|---|
| **2D Virtualization** | Built-in Core Engine | Only visible rows and columns are mounted to the DOM |
| **Interactive Sorting** | `SortingPlugin` | Multi-directional column header sorting |
| **Global Quick Filter** | `QuickFilterPlugin` | Real-time filtering across all fields with debounce |
| **Column Resizing** | `ResizePlugin` | Header drag handles with custom min/max constraints |
| **Column Reordering** | `ColumnReorderPlugin` | Drag-and-drop column positioning |
| **Row Selection** | `SelectionPlugin` | Multi-row checkbox selection with bulk action bar |
| **Pinned Action Columns** | Custom Column Def | Action buttons stick smoothly during horizontal scroll |

---

## Getting started

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FKRZK-Apps%2Fomnigrid-template-nextjs-admin-dashboard)


```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` for a production build and
`npm run typecheck` to check TypeScript.

## Routes

| Route        | Purpose                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------- |
| `/`          | Dashboard overview with statistics and quick actions                                     |
| `/users`     | User directory with sorting, selection, quick filtering, resizing, reordering, and pinned row actions |
| `/analytics` | Placeholder for analytics features                                                       |
| `/billing`   | Placeholder for billing features                                                         |
| `/settings`  | Placeholder for application settings                                                     |

Routes live in `app/(admin)/`. The shared route-group layout keeps the sidebar
in place while navigating. Add new sections by creating a `page.tsx` in a
folder under `app/(admin)/` and adding its link to `src/components/Sidebar.tsx`.

## Project structure

- `app/` — Next.js App Router routes, shared layouts, and global styles
- `src/components/` — sidebar, page sections, dashboard, and grid components
- `src/columns/` — OmniGrid column definitions
- `src/data/` — typed user data and demo data generation
- `src/renderers/` — custom cell renderers

The grid example uses the MIT-licensed selection, sorting, quick-filter,
column-reorder, and resize plugins. Replace the demo data service in
`src/data/dataService.ts` with your own API or persistence layer when building
your application.
