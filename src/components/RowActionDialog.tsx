"use client";

import { useEffect, useId, useRef } from "react";
import type { UserRow } from "../data/types";
import type { UserRowAction } from "./RowActionsMenu";

export interface RowActionDialogProps {
    action: UserRowAction;
    user: UserRow;
    onClose: () => void;
}

export function RowActionDialog({ action, user, onClose }: RowActionDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    const descriptionId = useId();
    const fullName: string = `${user.firstName} ${user.lastName}`;
    const title: string = action === "view" ? "Profile preview" : "Edit user";
    const description: string =
        action === "view" ? "This profile view is a demo placeholder." : "This edit form is a demo placeholder.";
    const closeDialog = (): void => dialogRef.current?.close();

    useEffect(() => {
        const dialog: HTMLDialogElement | null = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            aria-modal="true"
            className="m-auto max-h-full max-w-lg overflow-auto rounded-xl border border-slate-200 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            style={{ width: "min(32rem, calc(100vw - 2rem))" }}
            onClose={onClose}
            onCancel={(event) => {
                event.preventDefault();
                closeDialog();
            }}
            onKeyDown={(event) => {
                if (event.key === "Escape") {
                    event.preventDefault();
                    closeDialog();
                }
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) closeDialog();
            }}
        >
            <div className="space-y-5 p-6">
                <div>
                    <h2 id={titleId} className="text-xl font-semibold">
                        {title}
                    </h2>
                    <p id={descriptionId} className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {description}
                    </p>
                </div>
                <dl className="space-y-2 rounded-lg bg-slate-50 p-4 text-sm dark:bg-slate-900">
                    <div className="flex justify-between gap-4">
                        <dt className="text-slate-500 dark:text-slate-400">Name</dt>
                        <dd className="text-right font-medium">{fullName}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                        <dt className="text-slate-500 dark:text-slate-400">Email</dt>
                        <dd className="break-all text-right font-medium">{user.email}</dd>
                    </div>
                </dl>
                <div className="flex justify-end">
                    <button
                        type="button"
                        autoFocus
                        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                        onClick={closeDialog}
                    >
                        Close
                    </button>
                </div>
            </div>
        </dialog>
    );
}
