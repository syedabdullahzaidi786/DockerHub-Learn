'use client';

import Navbar from "@/components/Navbar";
import { Terminal, Box, Zap, Shield, ChevronRight, Users, BookOpen, Star, ArrowRight, HelpCircle, MessageCircle, Mail, ChevronDown } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 transition-colors selection:bg-blue-100 dark:selection:bg-blue-900/40">
      <Navbar />

      {/* Background Animated Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"
        />
        <motion.div
          style={{ y: backgroundY }}
          className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] bg-indigo-500/10 blur-[120px] rounded-full"
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex-1 text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-8 backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                v2.5: The Ultimate Docker Suite
              </motion.div>

              <h1 className="text-6xl sm:text-8xl font-black text-zinc-900 dark:text-white mb-6 tracking-tighter leading-[0.95]">
                Ship Faster. <br />
                <span className="text-blue-600 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500">Scalably.</span>
              </h1>

              <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                The absolute gold standard for learning Docker.
                Visual instructions, interactive quizzes, and production-ready examples.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link
                  href="/docker"
                  className="group w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-all shadow-2xl shadow-blue-500/40 hover:-translate-y-1 active:scale-95"
                >
                  Start Learning Free <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-zinc-950 bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i + 10}`} alt="user" />
                    </div>
                  ))}
                  <div className="pl-6 text-sm font-medium text-zinc-500 flex items-center">
                    Trusted by 25k+ high-performance devs
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "circOut" }}
              className="flex-1 relative"
            >
              <div className="relative aspect-square w-full max-w-[500px] mx-auto">
                <div className="absolute inset-0 bg-blue-600 rounded-3xl rotate-6 blur-2xl opacity-10 animate-pulse" />
                <div className="relative z-10 bg-zinc-900 rounded-[2.5rem] p-2 border border-zinc-800 shadow-3xl overflow-hidden group">
                  <Image
                    src="/images/hero_viz.png"
                    alt="Docker Hero"
                    width={500}
                    height={500}
                    className="rounded-[2.2rem] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curriculum Mastery Path */}
      <section className="py-32 bg-zinc-50 dark:bg-zinc-900/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-6xl font-black text-zinc-900 dark:text-white mb-6 tracking-tight">The Mastery Path</h2>
            <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
              A carefully curated curriculum designed to take you from a complete beginner to a containerization expert.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <MasteryCard
              step="01"
              title="Fundamentals"
              desc="Images, Containers, and the Docker Engine architecture."
              color="blue"
              icon={<Box />}
            />
            <MasteryCard
              step="02"
              title="Orchestration"
              desc="Compose, Swarm, and multi-container management."
              color="indigo"
              icon={<Zap />}
            />
            <MasteryCard
              step="03"
              title="Persistence"
              desc="Volumes, Bind Mounts, and stateful application design."
              color="emerald"
              icon={<Shield />}
            />
            <MasteryCard
              step="04"
              title="Production"
              desc="CI/CD integration, Security, and Optimization."
              color="amber"
              icon={<Star />}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-20 rounded-[3rem] overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl"
          >
            <Image
              src="/images/curriculum.png"
              alt="Curriculum Grid"
              width={1200}
              height={400}
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Testimonials / Social Proof */}
      <section className="py-32 bg-white dark:bg-zinc-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-8 tracking-tight">Engineers ❤️ DockerHub Learn</h2>
              <div className="space-y-6">
                <TestimonialCard
                  name="Sarah Chen"
                  role="Senior DevOps Engineer at Vercel"
                  text="The visual approach here is unmatched. I recommend this to every junior joining our infra team."
                  avatar="https://i.pravatar.cc/100?u=sarah"
                />
                <TestimonialCard
                  name="Marcus Thorne"
                  role="Fullstack Lead at Stripe"
                  text="The interactive quizzes actually test real-world scenarios, not just syntax. Brilliant platform."
                  avatar="https://i.pravatar.cc/100?u=marcus"
                />
              </div>
            </div>
            <div className="flex-1 relative">
              <motion.div
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
                className="relative z-10 rounded-[4rem] overflow-hidden shadow-3xl border border-zinc-100 dark:border-zinc-800"
              >
                <Image
                  src="/images/community.png"
                  alt="Community visualization"
                  width={600}
                  height={600}
                  className="w-full h-auto"
                />
              </motion.div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-500/20 blur-[100px] -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-zinc-50 dark:bg-zinc-900/30">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-zinc-900 dark:text-white mb-4">Common Questions</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Everything you need to know about the course and Docker.</p>
          </div>
          <div className="space-y-4">
            <FAQItem
              q="Is this course suitable for absolute beginners?"
              a="Yes! We start from the very basics (images vs containers) and progressively move to advanced orchestration and security."
            />
            <FAQItem
              q="Do I need to pay for Docker Desktop to learn here?"
              a="No, you can follow almost all examples using the free personal version of Docker Desktop or by installing Docker Engine on Linux."
            />
            <FAQItem
              q="Will I get a certificate upon completion?"
              a="Once you complete all modules and pass the final mastery quiz, you'll be able to download a digital certificate of completion."
            />
            <FAQItem
              q="How long does it take to complete the Mastery Path?"
              a="Most students complete the core chapters in about 5-8 hours of focused study."
            />
          </div>
        </div>
      </section>

      {/* Call to Action Expansion */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[4rem] p-12 sm:p-24 text-center text-white relative overflow-hidden shadow-3xl">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-1/2 -left-1/4 w-[100%] h-[100%] bg-white blur-[150px]"
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-left">
            <div className="flex-1">
              <h2 className="text-4xl sm:text-6xl font-black mb-6 leading-tight">Join the Wave. <br /> Master the Cloud.</h2>
              <p className="text-blue-50/80 mb-8 text-xl max-w-lg">
                Subscribe to our newsletter for weekly Docker tips and advanced deployment strategies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="dev@example.com"
                  className="px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/50 w-full md:w-80"
                />
                <button className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-lg hover:bg-zinc-100 transition-all">Join Free</button>
              </div>
            </div>
            <div className="hidden lg:block flex-shrink-0 animate-bounce">
              <div className="bg-white/10 p-12 rounded-full border border-white/20 backdrop-blur-xl">
                <Mail size={80} strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-12 gap-8">
            <Link href="#" className="text-zinc-400 hover:text-blue-500 transition-colors font-bold text-sm tracking-widest uppercase">Curriculum</Link>
            <Link href="#" className="text-zinc-400 hover:text-blue-500 transition-colors font-bold text-sm tracking-widest uppercase">Community</Link>
            <Link href="#" className="text-zinc-400 hover:text-blue-500 transition-colors font-bold text-sm tracking-widest uppercase">DevOps Blog</Link>
          </div>
          <p className="text-zinc-400 dark:text-zinc-600 font-medium max-w-md mx-auto leading-relaxed">
            DockerHub Learn is an independent educational platform. All Docker trademarks belong to Docker, Inc.
          </p>
          <div className="mt-8 pt-8 border-t border-zinc-100 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-400 text-xs">© 2026 DockerHub Learn. Premium DevOps Education.</p>
            <div className="flex gap-4">
              <MessageCircle className="text-zinc-300 w-5 h-5 cursor-pointer hover:text-blue-500" />
              <Star className="text-zinc-300 w-5 h-5 cursor-pointer hover:text-blue-500" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MasteryCard({ step, title, desc, color, icon }: any) {
  const colors: any = {
    blue: "bg-blue-600 shadow-blue-500/20",
    indigo: "bg-indigo-600 shadow-indigo-500/20",
    emerald: "bg-emerald-600 shadow-emerald-500/20",
    amber: "bg-amber-500 shadow-amber-500/20"
  }

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-xl group cursor-default"
    >
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 shadow-2xl ${colors[color]}`}>
        {icon}
      </div>
      <span className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em] mb-2 block">{step} Module</span>
      <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-3 tracking-tighter">{title}</h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">{desc}</p>
    </motion.div>
  )
}

function TestimonialCard({ name, role, text, avatar }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="p-8 rounded-[2rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 flex gap-6 group hover:border-blue-500 transition-all shadow-sm"
    >
      <img src={avatar} alt={name} className="w-16 h-16 rounded-2xl grayscale group-hover:grayscale-0 transition-all border-2 border-white dark:border-zinc-800" />
      <div>
        <p className="text-zinc-700 dark:text-zinc-300 font-bold mb-4 italic leading-relaxed text-lg underline decoration-blue-500/20 decoration-4">"{text}"</p>
        <h5 className="font-black text-zinc-900 dark:text-white text-sm">{name}</h5>
        <span className="text-[10px] font-bold text-blue-600/60 uppercase tracking-widest">{role}</span>
      </div>
    </motion.div>
  )
}

function FAQItem({ q, a }: any) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-white dark:bg-zinc-950 overflow-hidden transition-all shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
      >
        <span className="text-lg font-bold text-zinc-900 dark:text-white tracking-tight">{q}</span>
        <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="px-6 pb-6 text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium"
          >
            {a}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
