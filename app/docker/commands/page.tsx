'use client';

import AlertBox from "@/components/AlertBox";
import CodeBlock from "@/components/CodeBlock";
import { motion } from "framer-motion";
import { Terminal, Copy, Command as CmdIcon } from "lucide-react";

const commands = [
    {
        cmd: "docker ps",
        purpose: "List running containers",
        syntax: "docker ps [OPTIONS]",
        example: "docker ps -a",
        output: "CONTAINER ID   IMAGE         COMMAND     STATUS       PORTS     NAMES\n7b...          hello-world   '/hello'    Exited (0)             dreamy_curie"
    },
    {
        cmd: "docker images",
        purpose: "List locally stored images",
        syntax: "docker images",
        example: "docker images",
        output: "REPOSITORY    TAG       IMAGE ID       CREATED       SIZE\nhello-world   latest    feb5d9fea6a5   2 years ago   13.3kB"
    },
    {
        cmd: "docker run",
        purpose: "Create and start a container",
        syntax: "docker run [OPTIONS] IMAGE [COMMAND] [ARG...]",
        example: "docker run -d nginx",
        output: "899...871 (Container ID)"
    },
    {
        cmd: "docker stop",
        purpose: "Stop one or more running containers",
        syntax: "docker stop CONTAINER_ID",
        example: "docker stop 899",
        output: "899"
    }
];

export default function DockerCommands() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
        >
            <header>
                <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Chapter 5</span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white mt-2 tracking-tight">Essential Commands</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed max-w-2xl">
                    Master the vocabulary of Docker. These commands form the foundation of your container operations.
                </p>
            </header>

            <div className="space-y-24">
                {commands.map((c, idx) => (
                    <motion.section
                        key={idx}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="group relative"
                    >
                        <div className="absolute -left-12 top-0 bottom-0 w-1 bg-zinc-100 dark:bg-zinc-800 rounded-full group-hover:bg-blue-600 transition-colors hidden xl:block" />

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                            <div className="bg-zinc-900 text-white px-5 py-2.5 rounded-2xl font-black text-xl shadow-2xl shadow-blue-500/10 border border-zinc-800 flex items-center gap-3 group-hover:scale-105 transition-transform">
                                <Terminal size={20} className="text-blue-500" />
                                {c.cmd}
                            </div>
                            <div className="text-zinc-400 font-bold uppercase text-xs tracking-[0.2em] pt-1 px-2">
                                {c.purpose}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 shadow-sm"
                            >
                                <div className="flex items-center gap-2 mb-4 text-zinc-400">
                                    <CmdIcon size={14} />
                                    <h5 className="text-[10px] uppercase tracking-widest font-black">Proper Syntax</h5>
                                </div>
                                <div className="font-mono text-sm text-blue-600 dark:text-blue-400 font-bold bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
                                    {c.syntax}
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 shadow-sm"
                            >
                                <div className="flex items-center gap-2 mb-4 text-zinc-400">
                                    <Copy size={14} />
                                    <h5 className="text-[10px] uppercase tracking-widest font-black">Live Example</h5>
                                </div>
                                <div className="font-mono text-sm text-zinc-900 dark:text-zinc-100 font-bold bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
                                    {c.example}
                                </div>
                            </motion.div>
                        </div>

                        <div className="relative group/code">
                            <div className="absolute top-4 left-4 z-10 text-[10px] font-black text-zinc-600 uppercase tracking-widest">Expected Console Output</div>
                            <CodeBlock code={c.output} language="bash" />
                        </div>
                    </motion.section>
                ))}
            </div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="pt-12"
            >
                <AlertBox type="info" title="Pro Developer Tip">
                    You can use the first 3 characters of a Container ID instead of the full ID for most commands. Docker is smart enough to find the unique match!
                </AlertBox>
            </motion.div>
        </motion.div>
    );
}
