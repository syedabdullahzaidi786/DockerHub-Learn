'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setSidebarOpen } from '@/store/dockerSlice';
import { Book, CheckCircle2, Circle, X, ArrowRight, Search as SearchIcon } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
    { title: 'Introduction', href: '/docker' },
    { title: 'System Requirements', href: '/docker/system-requirements' },
    { title: 'Installation', href: '/docker/installation' },
    { title: 'First Program', href: '/docker/first-program' },
    { title: 'Basic Commands', href: '/docker/commands' },
    { title: 'Example Projects', href: '/docker/examples' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const dispatch = useDispatch();
    const { completedLessons, isSidebarOpen } = useSelector((state: RootState) => state.docker);
    const [searchQuery, setSearchQuery] = useState('');

    const closeSidebar = () => dispatch(setSidebarOpen(false));

    const filteredItems = useMemo(() => {
        return menuItems.filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    return (
        <>
            {/* Mobile Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-zinc-950/60 backdrop-blur-sm lg:hidden"
                        onClick={closeSidebar}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Content */}
            <aside className={`
        fixed inset-y-0 left-0 z-50 w-80 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) lg:relative lg:translate-x-0 lg:z-0 lg:w-64 lg:h-[calc(100vh-4rem)] lg:sticky lg:top-16
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
                <div className="flex flex-col h-full">
                    <div className="p-8 flex items-center justify-between lg:hidden border-b border-zinc-100 dark:border-zinc-800 mb-2">
                        <span className="font-black text-xl tracking-tighter dark:text-white">DockerHub Learn</span>
                        <button onClick={closeSidebar} className="p-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                            <X size={20} className="text-zinc-500" />
                        </button>
                    </div>

                    <div className="px-6 py-4">
                        <div className="relative group">
                            <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search lessons..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl text-xs font-bold transition-all outline-none text-zinc-800 dark:text-zinc-200"
                            />
                        </div>
                    </div>

                    <nav className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-1 scrollbar-hide">
                        <h3 className="text-[10px] font-black text-zinc-400 dark:text-zinc-600 uppercase tracking-[0.2em] mb-6 px-3">
                            Mastery Path
                        </h3>
                        {filteredItems.map((item, idx) => {
                            const isActive = pathname === item.href;
                            const isCompleted = completedLessons.includes(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={closeSidebar}
                                    className="block group"
                                >
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[13px] font-bold transition-all relative overflow-hidden ${isActive
                                                ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30'
                                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-200'
                                            }`}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="active-pill"
                                                className="absolute inset-0 bg-blue-600 -z-10"
                                            />
                                        )}

                                        <div className="flex-shrink-0">
                                            {isCompleted ? (
                                                <CheckCircle2 className={`w-5 h-5 ${isActive ? 'text-blue-200' : 'text-green-500'}`} />
                                            ) : (
                                                <Circle className={`w-5 h-5 ${isActive ? 'text-blue-300' : 'text-zinc-300 dark:text-zinc-700'}`} strokeWidth={isActive ? 3 : 2} />
                                            )}
                                        </div>
                                        <span className="flex-1 truncate">{item.title}</span>
                                        {isActive && <ArrowRight size={14} className="text-blue-200" />}
                                    </motion.div>
                                </Link>
                            );
                        })}
                        {filteredItems.length === 0 && (
                            <div className="p-8 text-center text-zinc-500 text-xs italic">
                                No lessons found matching "{searchQuery}"
                            </div>
                        )}
                    </nav>
                </div>
            </aside>
        </>
    );
}
