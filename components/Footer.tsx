"use client";

export default function Footer() {
    return (
        <footer className="py-8 border-t bg-background">
            <div className="container px-4 md:px-6 text-center text-muted-foreground text-sm">
                <p>&copy; {new Date().getFullYear()} Alaa. All rights reserved.</p>
                <p className="mt-2">Built with Next.js, Tailwind CSS, and Framer Motion.</p>
            </div>
        </footer>
    );
}
