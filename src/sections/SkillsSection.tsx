"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
    {
        category: "Frontend & UI", items: [
            { name: "React.js / JavaScript", level: 90 },
            { name: "HTML5 & CSS3", level: 95 },
            { name: "Responsive UI", level: 85 }
        ]
    },
    {
        category: "Backend, AI & Data", items: [
            { name: "Python / C / C++", level: 85 },
            { name: "REST APIs & MySQL", level: 80 },
            { name: "TensorFlow & Pandas", level: 75 }
        ]
    },
    {
        category: "Tools & Integration", items: [
            { name: "OpenAI / Google API", level: 85 },
            { name: "Git & GitHub", level: 90 },
            { name: "Docker & VS Code", level: 80 }
        ]
    }
];

export function SkillsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants: import("framer-motion").Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVariants: import("framer-motion").Variants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
    };

    return (
        <section id="skills" className="py-24 relative overflow-hidden bg-white/5 dark:bg-black/20">
            <div className="container px-4 sm:px-6 mx-auto">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="max-w-5xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-space font-bold tracking-tight mb-4 text-glow">
                            Core <span className="text-accent space-x-1">Competencies</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mx-auto" />
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                        {skills.map((skillGroup, idx) => (
                            <motion.div key={idx} variants={itemVariants} className="space-y-6">
                                <h3 className="text-xl font-space font-semibold tracking-wide border-b border-white/10 pb-2 text-foreground/80">{skillGroup.category}</h3>
                                <div className="space-y-5">
                                    {skillGroup.items.map((skill, i) => (
                                        <div key={i} className="space-y-2">
                                            <div className="flex justify-between items-center text-sm font-medium">
                                                <span className="text-foreground">{skill.name}</span>
                                                <span className="text-foreground/50">{skill.level}%</span>
                                            </div>
                                            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden relative">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                                                    transition={{ duration: 1.5, delay: 0.2 + (i * 0.1), ease: "easeOut" }}
                                                    className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-primary to-accent"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
