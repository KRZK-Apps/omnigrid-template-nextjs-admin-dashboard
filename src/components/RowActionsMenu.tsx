"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import type { UserRow } from "../data/types";

export type UserRowAction = "view" | "edit";

export interface RowActionsMenuProps {
    user: UserRow;
    onAction: (action: UserRowAction, user: UserRow) => void;
}

interface MenuPosition {
    top: number;
    left: number;
}

export function RowActionsMenu({ user, onAction }: RowActionsMenuProps) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const viewProfileRef = useRef<HTMLButtonElement>(null);
    const editUserRef = useRef<HTMLButtonElement>(null);
    const menuId = useId();
    const fullName: string = `${user.firstName} ${user.lastName}`;

    useEffect(() => {
        if (!isOpen) return;

        const handlePointerDown = (event: PointerEvent): void => {
            const target: EventTarget | null = event.target;
            if (
                target instanceof Node &&
                (menuRef.current?.contains(target) || triggerRef.current?.contains(target))
            ) {
                return;
            }
            setIsOpen(false);
        };
        const closeMenu = (): void => setIsOpen(false);
        const handleKeyDown = (event: globalThis.KeyboardEvent): void => {
            if (event.key === "Escape") {
                setIsOpen(false);
                triggerRef.current?.focus();
            }
        };

        window.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", closeMenu);
        window.addEventListener("scroll", closeMenu, true);

        return () => {
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", closeMenu);
            window.removeEventListener("scroll", closeMenu, true);
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        viewProfileRef.current?.focus();
    }, [isOpen]);

    const openMenu = (): void => {
        const trigger: HTMLButtonElement | null = triggerRef.current;
        if (!trigger) return;

        const rect: DOMRect = trigger.getBoundingClientRect();
        const menuWidth: number = 160;
        const menuHeight: number = 88;
        const top: number =
            rect.bottom + menuHeight <= window.innerHeight - 8 ? rect.bottom : rect.top - menuHeight;
        const left: number = Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8));

        setMenuPosition({
            top: Math.max(8, top),
            left,
        });
        setIsOpen(true);
    };

    const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();

        const menuItems: (HTMLButtonElement | null)[] = [viewProfileRef.current, editUserRef.current];

        const currentIndex: number = menuItems.findIndex((item: HTMLButtonElement | null) => item === document.activeElement);
        const nextIndex: number =
            event.key === "Home"
                ? 0
                : event.key === "End"
                  ? menuItems.length - 1
                  : (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + menuItems.length) % menuItems.length;
        menuItems[nextIndex]?.focus();
    };

    const handleAction = (action: UserRowAction): void => {
        onAction(action, user);
        setIsOpen(false);
        triggerRef.current?.focus();
    };

    return (
        <>
            <div className="flex h-full w-full items-center justify-center">
                <button
                    ref={triggerRef}
                    type="button"
                    aria-label={`Actions for ${fullName}`}
                    aria-haspopup="menu"
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    title={`Actions for ${fullName}`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={(event) => {
                        event.stopPropagation();
                        if (isOpen) {
                            setIsOpen(false);
                        } else {
                            openMenu();
                        }
                    }}
                >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <circle cx="4" cy="10" r="1.5" />
                        <circle cx="10" cy="10" r="1.5" />
                        <circle cx="16" cy="10" r="1.5" />
                    </svg>
                </button>
            </div>
            {isOpen &&
                menuPosition &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        ref={menuRef}
                        id={menuId}
                        role="menu"
                        aria-label={`Actions for ${fullName}`}
                        className="fixed z-[1200] min-w-40 overflow-hidden rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-800"
                        style={{ top: menuPosition.top, left: menuPosition.left }}
                        onKeyDown={handleMenuKeyDown}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            ref={viewProfileRef}
                            type="button"
                            role="menuitem"
                            className="block w-full rounded px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none dark:text-slate-200 dark:hover:bg-slate-700 dark:focus:bg-slate-700"
                            onClick={() => handleAction("view")}
                        >
                            View profile
                        </button>
                        <button
                            ref={editUserRef}
                            type="button"
                            role="menuitem"
                            className="block w-full rounded px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none dark:text-slate-200 dark:hover:bg-slate-700 dark:focus:bg-slate-700"
                            onClick={() => handleAction("edit")}
                        >
                            Edit user
                        </button>
                    </div>,
                    document.body,
                )}
        </>
    );
}
