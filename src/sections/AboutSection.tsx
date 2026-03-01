"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Code2, BrainCircuit } from "lucide-react";

const stats = [
    { label: "Hackathon Awards", value: "2", icon: Award },
    { label: "Projects Built", value: "5+", icon: Code2 },
    { label: "AI Integrations", value: "4+", icon: BrainCircuit },
];

export function AboutSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants: import("framer-motion").Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
    };

    const itemVariants: import("framer-motion").Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="container px-4 sm:px-6 mx-auto">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="max-w-4xl mx-auto"
                >
                    <motion.div variants={itemVariants} className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-space font-bold tracking-tight mb-4 text-glow">
                            About <span className="text-primary">Me</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mx-auto" />
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div variants={itemVariants} className="space-y-6 text-foreground/80 leading-relaxed text-lg">
                            <p>
                                I am an <strong className="text-foreground">Entry-level Associate Software Engineer</strong> and MCA student combining computer science fundamentals with modern web development. My focus is on creating responsive user interfaces, building strong backend logic logic, and integrating third-party systems.
                            </p>
                            <p>
                                With hands-on experience designing, building, and testing applications using <span className="text-primary font-medium">Python, JavaScript, and React</span>, I specialize in API integration, debugging, and AI-enabled applications. I bring competitive problem-solving skills recognized through multiple state-level hackathon wins.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="grid sm:grid-cols-2 gap-4">
                            {stats.map((stat, i) => (
                                <div
                                    key={i}
                                    className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform duration-300"
                                >
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <stat.icon className="text-primary" size={24} />
                                    </div>
                                    <h3 className="text-3xl font-space font-bold text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/50 mb-1">{stat.value}</h3>
                                    <p className="text-sm font-medium text-foreground/60 uppercase tracking-wide">{stat.label}</p>
                                </div>
                            ))}
                            <div className="glass p-6 rounded-2xl flex items-center justify-center sm:hidden text-center text-foreground/50 text-sm font-space uppercase tracking-widest bg-card/20">
                                More to come
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
