'use client';

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function DockerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-white dark:bg-zinc-950 transition-colors">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex">
                    <Sidebar />
                    <main className="flex-1 py-10 lg:pl-10 min-w-0 overflow-hidden">
                        <div className="max-w-4xl mx-auto lg:mx-0">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
