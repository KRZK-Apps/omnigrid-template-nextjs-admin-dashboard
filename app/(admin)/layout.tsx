import type { ReactNode } from "react";
import { Sidebar } from "@/src/components/Sidebar";

interface AdminLayoutProps {
    children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    return (
        <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900">
            <Sidebar />
            <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-slate-50 dark:bg-slate-900">
                <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-6">{children}</div>
                <footer className="shrink-0 border-t border-slate-200 px-6 py-2 text-right text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <a
                        href="https://omnigrid.cc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-slate-700 hover:underline dark:hover:text-slate-200"
                    >
                        Powered by <span className="font-medium">OmniGrid</span>
                    </a>
                </footer>
            </main>
        </div>
    );
}
