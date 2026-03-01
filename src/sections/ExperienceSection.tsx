"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const experiences = [
    {
        role: "Master of Computer Application (MCA)",
        company: "IMIT, Cuttack",
        date: "Sept 2024 - Present",
        desc: "Pursuing advanced studies in computer applications, focusing on software engineering, API integration, and modern web development."
    },
    {
        role: "1st Position — State Level Hackathon",
        company: "BPUT Hackathon",
        date: "Hackathon Win",
        desc: "Contributed to building an AI-based career intelligence platform for BPUT students. Delivered the project under strict hackathon constraints."
    },
    {
        role: "3rd Position — State Level Hackathon",
        company: "BPUT Hackathon",
        date: "Hackathon Win",
        desc: "Participated in developing an AI-powered communication system converting sign language to speech and vice versa."
    },
    {
        role: "Bachelor of Arts (Economics)",
        company: "Debray Nayapalli College",
        date: "Aug 2020 - June 2023",
        desc: "Completed undergraduate degree with a strong foundational understanding of economics, data, and analytical thinking."
    }
];

export function ExperienceSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section id="experience" className="py-24 relative overflow-hidden bg-white/5 dark:bg-black/20" ref={containerRef}>
            <div className="container px-4 sm:px-6 mx-auto">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <h2 className="text-3xl md:text-5xl font-space font-bold tracking-tight mb-4 text-glow">
                            Academic & <span className="text-accent space-x-1">Experience</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mx-auto mb-8" />
                    </motion.div>
                </div>

                <div className="max-w-3xl mx-auto relative pl-8 md:pl-0">
                    {/* Vertical Timeline Line */}
                    <div className="absolute left-10 md:left-1/2 top-4 bottom-4 w-0.5 bg-border/50 -translate-x-1/2 hidden sm:block overflow-hidden">
                        <motion.div
                            style={{ scaleY: pathLength, transformOrigin: "top" }}
                            className="w-full h-full bg-gradient-to-b from-primary via-accent to-transparent"
                        />
                    </div>

                    <div className="space-y-12">
                        {experiences.map((exp, idx) => {
                            const direction = idx % 2 === 0 ? 1 : -1;

                            return (
                                <div key={idx} className="relative flex items-center justify-between md:justify-normal w-full overflow-hidden sm:overflow-visible">
                                    {/* Timeline Dot */}
                                    <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-background border-4 border-primary z-10 hidden sm:block shadow-[0_0_15px_rgba(99,102,241,0.5)]" />

                                    {/* Content Card */}
                                    <motion.div
                                        initial={{ opacity: 0, x: direction * 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                        className={`w-full md:w-5/12 glass-panel p-6 rounded-2xl ${idx % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                                            }`}
                                    >
                                        <div className="flex flex-col mb-4">
                                            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-1">{exp.date}</span>
                                            <h3 className="text-xl font-space font-bold text-foreground">{exp.role}</h3>
                                            <h4 className="text-sm font-medium text-foreground/60">{exp.company}</h4>
                                        </div>
                                        <p className="text-foreground/70 text-sm leading-relaxed">
                                            {exp.desc}
                                        </p>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}
