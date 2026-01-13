'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, HelpCircle, Trophy } from 'lucide-react';

interface Question {
    id: number;
    question: string;
    options: string[];
    correct: number;
}

interface QuizProps {
    title: string;
    questions: Question[];
}

export default function Quiz({ title, questions }: QuizProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    const handleSelect = (index: number) => {
        if (selected !== null) return;
        setSelected(index);
        const correct = index === questions[currentStep].correct;
        setIsCorrect(correct);
        if (correct) setScore(s => s + 1);
    };

    const next = () => {
        if (currentStep < questions.length - 1) {
            setCurrentStep(s => s + 1);
            setSelected(null);
            setIsCorrect(null);
        } else {
            setIsFinished(true);
        }
    };

    if (isFinished) {
        return (
            <div className="my-12 p-12 rounded-[3rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-center shadow-2xl relative overflow-hidden">
                <Trophy size={100} className="mx-auto mb-6 text-white/20 absolute -top-4 -right-4" />
                <h3 className="text-4xl font-black mb-4">Quiz Finished!</h3>
                <p className="text-blue-100 text-lg mb-8">You scored {score} out of {questions.length} correct.</p>
                <button
                    onClick={() => {
                        setCurrentStep(0);
                        setIsFinished(false);
                        setScore(0);
                        setSelected(null);
                        setIsCorrect(null);
                    }}
                    className="px-10 py-4 bg-white text-blue-600 rounded-2xl font-black text-lg shadow-xl"
                >
                    Try Again
                </button>
            </div>
        );
    }

    const q = questions[currentStep];

    return (
        <div className="my-12 p-8 sm:p-12 rounded-[3rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-inner">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-xl text-white">
                        <HelpCircle size={20} />
                    </div>
                    <h3 className="text-xl font-black text-zinc-900 dark:text-white tracking-tight">{title} Quiz</h3>
                </div>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Question {currentStep + 1}/{questions.length}</span>
            </div>

            <h4 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">{q.question}</h4>

            <div className="space-y-3">
                {q.options.map((opt, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSelect(idx)}
                        className={`w-full p-6 rounded-2xl text-left font-bold transition-all border-2 flex items-center justify-between group ${selected === idx
                                ? isCorrect
                                    ? 'bg-green-500/10 border-green-500 text-green-700 dark:text-green-400'
                                    : 'bg-red-500/10 border-red-500 text-red-700 dark:text-red-400'
                                : 'bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-blue-500'
                            }`}
                    >
                        <span>{opt}</span>
                        {selected === idx && (
                            isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />
                        )}
                        {selected !== idx && selected === null && (
                            <div className="w-6 h-6 rounded-full border-2 border-zinc-200 group-hover:border-blue-500 transition-colors" />
                        )}
                    </button>
                ))}
            </div>

            <AnimatePresence>
                {selected !== null && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-8 flex justify-end"
                    >
                        <button
                            onClick={next}
                            className="flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 rounded-2xl font-black transition-transform active:scale-95"
                        >
                            Next Question <ArrowRight size={20} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
