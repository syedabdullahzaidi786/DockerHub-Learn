'use client';

import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setOS, toggleTheme, toggleSidebar, OS } from '@/store/dockerSlice';
import { Monitor, Moon, Sun, Laptop, Terminal, Menu, X } from 'lucide-react';

export default function Navbar() {
    const dispatch = useDispatch();
    const { selectedOS, theme, isSidebarOpen } = useSelector((state: RootState) => state.docker);

    return (
        <nav className="sticky top-0 z-50 w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 backdrop-blur-md bg-opacity-80 dark:bg-opacity-80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-4">
                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => dispatch(toggleSidebar())}
                            className="lg:hidden p-2 -ml-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>

                        <Link href="/" className="flex items-center gap-2">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <Terminal className="text-white w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold text-zinc-900 dark:text-white hidden sm:block">
                                DockerHub <span className="text-blue-600">Learn</span>
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl items-center">
                            {(['windows', 'linux', 'mac'] as OS[]).map((os) => (
                                <button
                                    key={os}
                                    onClick={() => dispatch(setOS(os))}
                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedOS === os
                                            ? 'bg-white dark:bg-zinc-700 text-blue-600 shadow-sm'
                                            : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                                        }`}
                                >
                                    {os.charAt(0).toUpperCase() + os.slice(1)}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => dispatch(toggleTheme())}
                            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
