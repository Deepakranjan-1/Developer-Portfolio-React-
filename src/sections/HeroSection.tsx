"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Code, Download, Terminal } from "lucide-react";
import { cn } from "@/utils/cn";

const roles = ["Software Developer", "MCA Student", "Hackathon Winner"];

export function HeroSection() {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
            <div className="container px-4 sm:px-6 mx-auto grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col gap-6"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-primary/20 w-fit">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                        </span>
                        <span className="text-sm font-medium tracking-wide">Available for Work</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-space font-bold leading-[1.1] tracking-tight">
                        Deepak Ranjan <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-blue-500 text-glow">
                            Sahoo
                        </span>
                    </h1>

                    <div className="flex flex-wrap items-center gap-2 text-xl md:text-2xl font-light text-foreground/80 h-[36px]">
                        <span>I'm a</span>
                        <span className="font-semibold text-foreground relative z-10 w-[250px]">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={roleIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4 }}
                                    className="absolute"
                                >
                                    {roles[roleIndex]}
                                </motion.span>
                            </AnimatePresence>
                        </span>
                    </div>

                    <p className="text-base md:text-lg max-w-[500px] text-foreground/70 leading-relaxed">
                        Building intelligent and scalable web solutions with a strong foundation in software engineering and AI integration.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-4">
                        <button className="group relative inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-all box-glow overflow-hidden">
                            <span className="relative z-10 flex items-center gap-2">
                                Explore Work <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                        </button>
                        <button className="flex items-center gap-2 px-6 py-3 border border-border bg-card/50 hover:bg-card hover:border-primary/50 text-foreground font-medium rounded-xl transition-all glass">
                            <Download size={18} /> Resume
                        </button>
                    </div>
                </motion.div>

                {/* Right Content - Abstract Visual Stack */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="relative lg:h-[600px] flex items-center justify-center lg:justify-end perspective-[1000px]"
                >
                    {/* Central Orb */}
                    <motion.div
                        animate={{ y: [-10, 10, -10] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-tr from-primary to-accent blur-3xl opacity-40 mix-blend-screen"
                    />

                    {/* Floating UI Elements */}
                    <div className="relative w-full max-w-sm aspect-square transform-style-3d rotate-[-5deg]">
                        <motion.div
                            animate={{ y: [-15, 15, -15], rotateZ: [-2, 2, -2] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 glass-panel rounded-2xl border border-primary/20 bg-background/50 p-6 flex flex-col z-20 shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                </div>
                                <Code className="text-primary" size={20} />
                            </div>
                            <div className="flex-1 rounded-lg bg-black/40 dark:bg-black/60 p-4 border border-white/5 font-mono text-sm overflow-hidden text-green-400">
                                <span className="text-primary-foreground dark:text-gray-400"># Initializing environment...</span>
                                <br />
                                <span className="text-blue-400">const</span> <span className="text-yellow-300">stack</span> = [<span className="text-accent">'React'</span>, <span className="text-accent">'Next.js'</span>];
                                <br />
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: [0, 1, 0] }}
                                    transition={{ repeat: Infinity, duration: 1 }}
                                >
                                    _
                                </motion.span>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [10, -10, 10], rotateZ: [2, -2, 2] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute top-12 -right-8 w-4/5 h-4/5 glass rounded-2xl border border-secondary/30 bg-secondary/20 z-10 shadow-xl flex items-center justify-center -translate-z-[50px]"
                        >
                            <Terminal className="text-accent/50 w-24 h-24" />
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.a
                href="#about"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/50 hover:text-primary transition-colors cursor-none lg:cursor-pointer"
            >
                <span className="text-xs uppercase tracking-widest font-space font-medium hidden md:block">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent" />
            </motion.a>
        </section>
    );
}
