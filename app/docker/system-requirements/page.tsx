'use client';

import AlertBox from "@/components/AlertBox";
import Quiz from "@/components/Quiz";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { CheckCircle2, Monitor } from "lucide-react";
import { motion } from "framer-motion";

export default function SystemRequirements() {
    const { selectedOS } = useSelector((state: RootState) => state.docker);

    const requirements = {
        windows: [
            { req: "Windows 10/11 (Home/Pro/Enterprise)", status: true },
            { req: "WSL 2 (Windows Subsystem for Linux)", status: true },
            { req: "4GB RAM (8GB recommended)", status: true },
            { req: "BIOS Virtualization (VT-x/AMD-V) enabled", status: true },
        ],
        linux: [
            { req: "A 64-bit version of Ubuntu, Debian, or CentOS", status: true },
            { req: "Linux kernel 4.x or higher", status: true },
            { req: "At least 4GB of RAM", status: true },
            { req: "Non-root user with sudo privileges", status: true },
        ],
        mac: [
            { req: "macOS 11+ (Big Sur or newer)", status: true },
            { req: "Apple Silicon or Intel Processor", status: true },
            { req: "4GB RAM", status: true },
            { req: "No Virtualization setting needed usually", status: true },
        ],
    };

    const quizQuestions = [
        {
            id: 1,
            question: "Which Windows feature is highly recommended for Docker performance?",
            options: ["Hyper-V Legacy", "WSL 2", "DirectX 12", "Windows Defender"],
            correct: 1
        },
        {
            id: 2,
            question: "What must be enabled in the BIOS for Docker to work on Windows?",
            options: ["Overclocking", "Virtualization (VT-x/AMD-V)", "Secure Boot", "Fast Boot"],
            correct: 1
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
        >
            <header>
                <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Chapter 2</span>
                <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-white mt-2 tracking-tight">System Requirements</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
                    Before we dive into installation, let's make sure your machine is ready for Docker operations.
                </p>
            </header>

            <motion.section
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] p-8 sm:p-12 border border-zinc-100 dark:border-zinc-800 shadow-xl shadow-zinc-200/20 dark:shadow-none"
            >
                <div className="flex items-center gap-4 mb-10">
                    <div className="bg-blue-600 w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Monitor size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Minimum Requirements</h2>
                        <p className="text-sm text-zinc-500 font-medium tracking-wide uppercase">Optimized for {selectedOS}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {requirements[selectedOS].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="group flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 transition-all hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/5"
                        >
                            <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <CheckCircle2 className="text-green-600 dark:text-green-500 w-4 h-4" />
                            </div>
                            <span className="text-zinc-700 dark:text-zinc-300 font-bold text-sm tracking-tight">{item.req}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {selectedOS === 'windows' && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <AlertBox type="warning" title="Crucial for Windows Users">
                        You must enable <strong>Virtualization</strong> in your BIOS settings. Without this, Docker Desktop will not be able to start. Also, ensure <strong>WSL 2</strong> is installed as it provides much better performance than Legacy Hyper-V.
                    </AlertBox>
                </motion.div>
            )}

            <motion.section variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
                <Quiz title="Readiness Check" questions={quizQuestions} />
            </motion.section>

            <section>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">Pro Tip</h2>
                <div className="p-6 rounded-3xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 text-blue-800 dark:text-blue-300">
                    Checking your specs? On {selectedOS === 'windows' ? 'Windows' : selectedOS === 'mac' ? 'Mac' : 'Linux'}, you can easily view system info from the {selectedOS === 'windows' ? 'Task Manager' : 'Terminal'}.
                </div>
            </section>
        </motion.div>
    );
}
