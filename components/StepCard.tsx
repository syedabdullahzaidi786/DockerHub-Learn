'use client';

import { CheckCircle2 } from 'lucide-react';

interface StepCardProps {
    stepNumber: number;
    title: string;
    children: React.ReactNode;
}

export default function StepCard({ stepNumber, title, children }: StepCardProps) {
    return (
        <div className="relative pl-12 pb-12 last:pb-0 group">
            {/* Connector Line */}
            <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-zinc-200 dark:bg-zinc-800 group-last:hidden" />

            {/* Step Indicator */}
            <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500 flex items-center justify-center z-10">
                <span className="text-blue-600 dark:text-blue-400 font-bold">{stepNumber}</span>
            </div>

            <div className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                    {title}
                </h4>
                <div className="text-zinc-600 dark:text-zinc-400 space-y-4">
                    {children}
                </div>
            </div>
        </div>
    );
}
