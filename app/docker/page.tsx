'use client';

import AlertBox from "@/components/AlertBox";
import StepCard from "@/components/StepCard";
import VideoPlayer from "@/components/VideoPlayer";
import Quiz from "@/components/Quiz";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { motion } from "framer-motion";

export default function WhatIsDocker() {
    const { selectedOS } = useSelector((state: RootState) => state.docker);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const quizQuestions = [
        {
            id: 1,
            question: "What is the primary purpose of a Docker container?",
            options: [
                "To provide a full Virtual Machine with its own OS",
                "To package an app with its dependencies for consistent environments",
                "To replace the Host OS kernel",
                "To solely store source code"
            ],
            correct: 1
        },
        {
            id: 2,
            question: "How do Docker containers differ from Virtual Machines?",
            options: [
                "Containers are larger in size",
                "Containers share the host OS kernel, making them lightweight",
                "VMs boot faster than containers",
                "Containers require a full Guest OS"
            ],
            correct: 1
        }
    ];

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-12"
        >
            <motion.header variants={item}>
                <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Chapter 1</span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white mt-2 tracking-tight">What is Docker?</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
                    Docker is an open-source platform that automates the deployment, scaling, and management of applications using containerization.
                </p>
            </motion.header>

            <motion.section variants={item}>
                <VideoPlayer
                    thumbnail="/images/video_intro.png"
                    title="Understanding the Docker Revolution"
                    duration="5:20"
                />
            </motion.section>

            <motion.section variants={item}>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">Introduction to Containers</h2>
                <div className="prose dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-400 space-y-4">
                    <p>
                        Think of a container like a shipping container in the physical world. It doesn't matter what's inside—it could be electronics, furniture, or toys. The shipping container provides a standard way to transport its contents via ship, truck, or train.
                    </p>
                    <p>
                        In software, a <strong>Docker Container</strong> is a lightweight, standalone, and executable package that includes everything needed to run a piece of software: code, runtime, system tools, system libraries, and settings.
                    </p>
                </div>

                <AlertBox type="info" title="Why is this important?">
                    Containers solve the "it works on my machine" problem by ensuring that the application runs exactly the same way in every environment, whether it's your local {selectedOS} machine or a production server.
                </AlertBox>
            </motion.section>

            <motion.section variants={item}>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
                    Docker vs Virtual Machines
                    <span className="text-xs font-normal text-zinc-400 px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full">Comparison</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
                    >
                        <h4 className="font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-zinc-400" /> Virtual Machines (VMs)
                        </h4>
                        <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                            <li className="flex items-start gap-2">• Include a full Guest OS</li>
                            <li className="flex items-start gap-2">• Hard-partitioned resources</li>
                            <li className="flex items-start gap-2">• Slow to boot (minutes)</li>
                            <li className="flex items-start gap-2">• Large size (GBs)</li>
                        </ul>
                    </motion.div>
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="bg-blue-50/50 dark:bg-blue-900/10 p-6 rounded-3xl border border-blue-100 dark:border-blue-900/20 transition-colors hover:border-blue-300 dark:hover:border-blue-700"
                    >
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" /> Docker Containers
                        </h4>
                        <ul className="space-y-3 text-sm text-blue-800/80 dark:text-blue-300/80">
                            <li className="flex items-start gap-2">• Share the Host OS kernel</li>
                            <li className="flex items-start gap-2">• Shared resources</li>
                            <li className="flex items-start gap-2">• Instant boot (seconds)</li>
                            <li className="flex items-start gap-2">• Tiny size (MBs)</li>
                        </ul>
                    </motion.div>
                </div>
            </motion.section>

            <motion.section variants={item}>
                <Quiz
                    title="Docker Basics"
                    questions={quizQuestions}
                />
            </motion.section>

            <motion.section variants={item}>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">Core Components</h2>
                <div className="grid grid-cols-1 gap-4">
                    <StepCard stepNumber={1} title="Docker Engine">
                        The heart of Docker. It's the client-server application that builds and runs containers using Docker components and services.
                    </StepCard>
                    <StepCard stepNumber={2} title="Docker Images">
                        Read-only templates used to create containers. An image is built from a Dockerfile.
                    </StepCard>
                    <StepCard stepNumber={3} title="Docker Hub">
                        The world's largest library and community for container images. It's like GitHub, but for Docker images.
                    </StepCard>
                </div>
            </motion.section>
        </motion.div>
    );
}
