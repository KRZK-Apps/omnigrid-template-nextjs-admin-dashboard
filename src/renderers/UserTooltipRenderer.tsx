import type { ReactNode } from "react";

export function UserTooltipRenderer(text: string): ReactNode {
    const lines: string[] = text
        .split(/\r?\n/)
        .map((line: string) => line.trim())
        .filter((line: string) => line.length > 0);

    return (
        <div className="space-y-1">
            {lines.map((line: string, index: number) => (
                <div key={index} className={index === 0 ? "font-medium" : "text-xs text-slate-500 dark:text-slate-400"}>
                    {line}
                </div>
            ))}
        </div>
    );
}
