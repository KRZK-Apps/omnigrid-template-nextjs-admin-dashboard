import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeBootstrap } from "@/src/components/ThemeBootstrap";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "OmniGrid Admin Dashboard",
    description: "Example admin dashboard built with OmniGrid data grid",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <ThemeBootstrap />
            </head>
            <body className={inter.className} suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
