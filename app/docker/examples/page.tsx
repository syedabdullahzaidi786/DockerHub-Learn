'use client';

import AlertBox from "@/components/AlertBox";
import CodeBlock from "@/components/CodeBlock";
import StepCard from "@/components/StepCard";
import { motion, useScroll, useTransform } from "framer-motion";
import { Server, Globe, Package, Zap, ArrowRight, ExternalLink } from "lucide-react";
import { useRef } from "react";

export default function Examples() {
    const scrollRef = useRef(null);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-16 pb-32"
        >
            <header>
                <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Chapter 6</span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white mt-2 tracking-tight">Real-World Examples</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed max-w-2xl">
                    Practical applications that show you how to Dockerize modern tech stacks like a pro.
                </p>
            </header>

            {/* Horizontal Scrolling Cards Section */}
            <section>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8 flex items-center gap-3">
                    <Globe className="text-blue-600" /> Popular Services
                </h2>
                <div className="flex overflow-x-auto pb-8 gap-6 no-scrollbar snap-x cursor-grab active:cursor-grabbing">
                    <ProjectCard
                        icon={<Server className="w-6 h-6" />}
                        title="Nginx Web Server"
                        description="The most popular web server and reverse proxy."
                        command="docker run -d -p 8080:80 nginx"
                        tags={["WebServer", "Proxy"]}
                    />
                    <ProjectCard
                        icon={<Server className="w-6 h-6" />}
                        title="Redis Cache"
                        description="Ultra-fast in-memory data structure store."
                        command="docker run -d -p 6379:6379 redis"
                        tags={["Caching", "NoSQL"]}
                    />
                    <ProjectCard
                        icon={<Server className="w-6 h-6" />}
                        title="PostgreSQL"
                        description="The world's most advanced open source database."
                        command="docker run -e POSTGRES_PASSWORD=mysecretpassword -d postgres"
                        tags={["Database", "SQL"]}
                    />
                </div>
            </section>

            <section className="pt-10">
                <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-10 tracking-tight">Project: Node.js App</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-4">
                        <StepCard stepNumber={1} title="The Dockerfile">
                            <p className="text-sm text-zinc-500 mb-4 font-medium italic">Create a file named Dockerfile in your app root.</p>
                            <motion.div
                                whileHover={{ scale: 1.01 }}
                                className="relative active:scale-[0.99] transition-transform"
                            >
                                <CodeBlock
                                    code={`FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]`}
                                    language="dockerfile"
                                />
                            </motion.div>
                        </StepCard>
                    </div>

                    <div className="space-y-8 flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="p-8 rounded-[3rem] bg-zinc-950 text-white border border-zinc-800 shadow-2xl relative group"
                        >
                            <div className="absolute top-4 right-8 text-[10px] font-black text-zinc-600 tracking-widest">BUILD COMMAND</div>
                            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <Zap size={18} className="text-amber-500" /> Build your image
                            </h4>
                            <CodeBlock code="docker build -t my-app ." />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="p-8 rounded-[3rem] bg-blue-600 text-white border border-blue-500 shadow-2xl relative"
                        >
                            <div className="absolute top-4 right-8 text-[10px] font-black text-blue-900/40 tracking-widest">RUN COMMAND</div>
                            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <Globe size={18} className="text-white" /> Launch the app
                            </h4>
                            <CodeBlock code="docker run -p 3000:3000 my-app" />
                        </motion.div>
                    </div>
                </div>
            </section>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
            >
                <AlertBox type="warning" title="Disk Cleanup">
                    Stopped containers and unused images consume storage. Use <code>docker system prune -a</code> to wipe all unused Docker data and reclaim gigabytes of space.
                </AlertBox>
            </motion.div>
        </motion.div>
    );
}

function ProjectCard({ icon, title, description, command, tags }: { icon: any, title: string, description: string, command: string, tags: string[] }) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="flex-shrink-0 w-80 p-8 rounded-[2.5rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-lg snap-center flex flex-col justify-between group h-[400px]"
        >
            <div>
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-zinc-800 flex items-center justify-center text-blue-600 mb-6 shadow-sm border border-zinc-100 dark:border-zinc-700 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {icon}
                </div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-3 tracking-tight">{title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed mb-6">{description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {tags.map(t => (
                        <span key={t} className="px-3 py-1 bg-zinc-200/50 dark:bg-zinc-800 rounded-full text-[10px] font-bold text-zinc-600 dark:text-zinc-500 tracking-wider transition-colors group-hover:bg-blue-500/10 group-hover:text-blue-500">
                            {t.toUpperCase()}
                        </span>
                    ))}
                </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
                <div className="text-[9px] font-bold text-zinc-600 mb-2 tracking-widest uppercase">Quick Run</div>
                <div className="text-[11px] font-mono text-zinc-300 truncate">{command}</div>
            </div>
        </motion.div>
    );
}
