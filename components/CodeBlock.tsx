'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
    code: string;
    language?: string;
}

export default function CodeBlock({ code, language = 'bash' }: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group my-6">
            <div className="absolute right-4 top-4 flex gap-2">
                <button
                    onClick={copyToClipboard}
                    className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all border border-zinc-700/50"
                    title="Copy code"
                >
                    {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                </button>
            </div>
            <div className="rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-2xl">
                <div className="px-4 py-2 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
                        <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/40" />
                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
                    </div>
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{language}</span>
                </div>
                <pre className="p-6 overflow-x-auto">
                    <code className="text-sm font-mono text-zinc-300">
                        {code}
                    </code>
                </pre>
            </div>
        </div>
    );
}
