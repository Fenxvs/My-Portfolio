import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
    title: "Alaa | Data Engineer Portfolio",
    description: "Portfolio of Alaa, a Data Engineer and AI/ML Enthusiast.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={cn(inter.variable, playfair.variable, "font-sans antialiased bg-background text-foreground min-h-screen")}>
                {children}
            </body>
        </html>
    );
}
