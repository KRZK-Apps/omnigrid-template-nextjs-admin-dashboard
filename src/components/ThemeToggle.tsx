"use client";

import { useLayoutEffect } from "react";

function getSavedTheme(): "dark" | "light" | null {
    try {
        const theme: string | null = localStorage.getItem("theme");
        return theme === "dark" || theme === "light" ? theme : null;
    } catch (error) {
        console.error("Unable to read the saved theme preference.", error);
        return null;
    }
}

export function ThemeToggle() {
    useLayoutEffect(() => {
        const savedTheme: "dark" | "light" | null = getSavedTheme();
        const prefersDark: boolean = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const isDark: boolean = savedTheme === "dark" || (savedTheme === null && prefersDark);
        document.documentElement.classList.toggle("dark", isDark);
    }, []);

    const toggle = (): void => {
        const isDark: boolean = document.documentElement.classList.contains("dark");
        const nextTheme: "dark" | "light" = isDark ? "light" : "dark";
        document.documentElement.classList.toggle("dark", nextTheme === "dark");
        localStorage.setItem("theme", nextTheme);
    };

    return (
        <button
            onClick={toggle}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            aria-label="Toggle theme"
            title="Toggle theme"
        >
            <svg className="hidden h-5 w-5 dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
            </svg>
            <svg className="h-5 w-5 dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
            </svg>
        </button>
    );
}
