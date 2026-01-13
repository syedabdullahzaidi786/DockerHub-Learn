'use client';

import AlertBox from "@/components/AlertBox";
import CodeBlock from "@/components/CodeBlock";
import StepCard from "@/components/StepCard";
import VideoPlayer from "@/components/VideoPlayer";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { motion } from "framer-motion";

export default function Installation() {
    const { selectedOS } = useSelector((state: RootState) => state.docker);

    const steps = {
        windows: [
            { title: "Download Docker Desktop", content: "Visit the official Docker website and download the 'Docker Desktop for Windows' installer." },
            { title: "Run Installer", content: "Launch the installer. Make sure the 'Use WSL 2 instead of Hyper-V' option is checked (recommended)." },
            { title: "Restart PC", content: "Once installation is complete, you may need to restart your computer to apply changes." },
            { title: "Start Docker", content: "Search for 'Docker Desktop' in your start menu and launch it. Accept the licensing agreement." },
        ],
        linux: [
            { title: "Update Repositories", content: "First, update your package index to ensure you have the latest information." },
            { title: "Install Certificates", content: "Install packages to allow apt to use a repository over HTTPS." },
            { title: "Add Docker GPG Key", content: "Add the official Docker GPG key to verify package integrity." },
            { title: "Install Docker Engine", content: "Finally, install the Docker Engine, CLI, and containerd." },
        ],
        mac: [
            { title: "Download Installer", content: "Download the 'Docker Desktop for Mac'. Choose either 'Apple Chip' or 'Intel Chip' based on your Mac." },
            { title: "Drag to Applications", content: "Open the downloaded .dmg file and drag the Docker icon to your Applications folder." },
            { title: "Grant Permissions", content: "Launch Docker from Applications. It will ask for privileged access to install networking components." },
        ],
    };

    const installCommands = {
        windows: "# No commands needed for initial install, use the UI installer.",
        linux: "sudo apt-get update\nsudo apt-get install docker-ce docker-ce-cli containerd.io",
        mac: "# No commands needed for initial install, use the .dmg file.",
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
        >
            <header>
                <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Chapter 3</span>
                <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-white mt-2 tracking-tight">Installation Guide</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
                    Follow these steps to get Docker running on your <span className="text-blue-600 font-bold">{selectedOS.toUpperCase()}</span> machine.
                </p>
            </header>

            <div className="space-y-6">
                {steps[selectedOS].map((step, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.15, type: "spring", stiffness: 100 }}
                        viewport={{ once: true }}
                    >
                        <StepCard stepNumber={idx + 1} title={step.title}>
                            {step.content}
                            {idx === steps[selectedOS].length - 1 && installCommands[selectedOS].startsWith('sudo') && (
                                <CodeBlock code={installCommands[selectedOS]} language="bash" />
                            )}
                        </StepCard>
                    </motion.div>
                ))}
            </div>

            <motion.section variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
                <VideoPlayer
                    thumbnail="/images/video_intro.png"
                    title={`Visual Guide: Installing Docker on ${selectedOS}`}
                    duration="8:45"
                />
            </motion.section>

            <motion.section
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-16 bg-zinc-950 p-8 sm:p-12 rounded-[3rem] border border-zinc-800 shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] pointer-events-none" />
                <h2 className="text-3xl font-black text-white mb-6 tracking-tighter">Run Your Test</h2>
                <p className="text-zinc-400 mb-8 max-w-lg">
                    Once installed, open your terminal (CMD, PowerShell, or Bash) and run this verification command:
                </p>
                <CodeBlock code="docker --version" />
                <p className="text-zinc-500 mt-6 text-sm font-medium italic">
                    Successful output: <code className="bg-zinc-800 text-green-400 px-2 py-1 rounded">Docker version 27.x.x, build ...</code>
                </p>
            </motion.section>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
            >
                <AlertBox type="error" title="Installation failing?">
                    If Docker Desktop fails to start, double-check that Virtualization is enabled in your BIOS and that your OS is fully updated.
                </AlertBox>
            </motion.div>
        </motion.div>
    );
}
