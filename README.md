# OmniGrid Admin Dashboard

A Next.js admin application starter featuring OmniGrid and MIT-licensed plugins.

- [Template repository](https://github.com/KRZK-Apps/omnigrid-template-nextjs-admin-dashboard)
- [OmniGrid repository](https://github.com/KRZK-Apps/omnigrid)
- [OmniGrid website](https://omnigrid.cc)

![OmniGrid admin dashboard template UI](docs/images/omnigrid-admin-dashboard.png)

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
