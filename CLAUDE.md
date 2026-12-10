# Instructions for AI Agents

- Read and follow `AGENTS.md` before changing the application. Its Next.js agent sections are managed by Next.js; preserve the generated blocks.
- This project uses the Next.js App Router. Before using or changing Next.js APIs, consult the installed documentation in `node_modules/next/dist/docs/` and follow the version-specific guidance.
- Add admin routes under `app/(admin)/`. The route group does not appear in URLs; update `src/components/Sidebar.tsx` when adding a navigable section.
- Keep code in the existing areas: shared UI in `src/components/`, grid column definitions in `src/columns/`, demo data in `src/data/`, and cell renderers in `src/renderers/`.
- Reuse the installed OmniGrid packages and existing project patterns. Do not add dependencies unless the task requires them.
- Validate application changes with `npm run typecheck` and `npm run build`.
