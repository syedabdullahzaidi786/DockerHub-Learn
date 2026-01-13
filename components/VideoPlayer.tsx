'use client';

import { useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoPlayerProps {
    thumbnail: string;
    title: string;
    duration: string;
}

export default function VideoPlayer({ thumbnail, title, duration }: VideoPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className="my-8 group">
            <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
                {/* Thumbnail Layer */}
                <AnimatePresence>
                    {!isPlaying && (
                        <motion.div
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-10"
                        >
                            <img src={thumbnail} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setIsPlaying(true)}
                                    className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-blue-500/50 group-hover:bg-blue-500 transition-colors"
                                >
                                    <Play size={32} fill="white" className="ml-1" />
                                </motion.button>
                            </div>
                            <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end">
                                <div>
                                    <h4 className="text-white font-black text-xl tracking-tight mb-1">{title}</h4>
                                    <span className="text-zinc-300 text-xs font-bold uppercase tracking-widest">{duration} Lesson Video</span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Video Simulation Layer */}
                {isPlaying && (
                    <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center text-center p-12">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="space-y-6"
                        >
                            <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto text-blue-500 animate-pulse">
                                <Shield size={32} />
                            </div>
                            <h3 className="text-white text-2xl font-black">Video Content Protected</h3>
                            <p className="text-zinc-500 text-sm max-w-sm">
                                This is a simulation. In a production environment, this would embed a curated YouTube or Vimeo player here.
                            </p>
                            <button
                                onClick={() => setIsPlaying(false)}
                                className="px-6 py-2 bg-zinc-800 text-zinc-300 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-zinc-700 transition-colors"
                            >
                                Reset Player
                            </button>
                        </motion.div>

                        {/* Controls Mimic */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex items-center gap-4">
                            <Pause size={18} className="text-white cursor-pointer" />
                            <div className="flex-1 h-1 bg-zinc-700 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: "0%" }}
                                    animate={{ width: "45%" }}
                                    className="h-full bg-blue-600"
                                />
                            </div>
                            <Volume2 size={18} className="text-white cursor-pointer" />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
