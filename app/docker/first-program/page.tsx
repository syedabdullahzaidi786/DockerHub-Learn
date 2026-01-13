'use client';

import AlertBox from "@/components/AlertBox";
import CodeBlock from "@/components/CodeBlock";
import StepCard from "@/components/StepCard";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Terminal as TerminalIcon, Sparkles } from "lucide-react";

export default function FirstProgram() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12 pb-20"
        >
            <header>
                <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Chapter 4</span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white mt-2 tracking-tight">Your First Docker Program</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed max-w-2xl">
                    The "Hello World" of Docker. Let's pull and run your first container to see the magic in action.
                </p>
            </header>

            <section className="space-y-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <StepCard stepNumber={1} title="Pull the Hello-World image">
                        <p className="mb-4">Docker images are stored in registries like Docker Hub. We'll start by downloading a tiny test image.</p>
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                            <CodeBlock code="docker pull hello-world" />
                        </div>
                    </StepCard>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <StepCard stepNumber={2} title="Run the Container">
                        <p className="mb-4">Now, let's create a container instance from that image and run it.</p>
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                            <CodeBlock code="docker run hello-world" />
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                            <Sparkles size={16} />
                            The container will output a message and then exit automatically.
                        </div>
                    </StepCard>
                </motion.div>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8 flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg text-white">
                        <Play size={18} fill="white" />
                    </div>
                    Under the Hood
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ExplanationCard
                        number="01"
                        title="Request"
                        desc="The Docker CLI sends a command to the Docker Daemon."
                        delay={0.1}
                    />
                    <ExplanationCard
                        number="02"
                        title="Fetch"
                        desc="Daemon pulls the 'hello-world' image from Docker Hub."
                        delay={0.2}
                    />
                    <ExplanationCard
                        number="03"
                        title="Execute"
                        desc="A new container is created and your message is printed."
                        delay={0.3}
                    />
                </div>
            </section>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
            >
                <AlertBox type="success" title="Mission Accomplished!">
                    If you see "Hello from Docker!", your installation is verified. You have successfully pulled your first image and executed it as a container!
                </AlertBox>
            </motion.div>
        </motion.div>
    );
}

function ExplanationCard({ number, title, desc, delay }: { number: string, title: string, desc: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            viewport={{ once: true }}
            className="p-8 rounded-[2rem] bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/5 group"
        >
            <div className="text-4xl font-black text-blue-600/20 group-hover:text-blue-600/40 transition-colors mb-4">{number}</div>
            <h4 className="text-lg font-black text-zinc-900 dark:text-white mb-3 tracking-tight">{title}</h4>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">{desc}</p>
        </motion.div>
    );
}
