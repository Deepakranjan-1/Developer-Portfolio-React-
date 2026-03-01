"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, ExternalLink } from "lucide-react";

export function ContactSection() {
    const containerVariants: import("framer-motion").Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="container px-4 sm:px-6 mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="max-w-3xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-space font-bold tracking-tight mb-4 text-glow">
                            Get In <span className="text-primary space-x-1">Touch</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mx-auto mb-8" />
                        <p className="text-foreground/70 text-lg">
                            Looking for opportunities. Feel free to reach out via email, phone, or connect with me on LinkedIn!
                        </p>
                    </div>

                    <motion.div
                        className="glass-panel p-8 md:p-12 rounded-3xl flex flex-col items-center justify-center gap-8"
                        layout
                    >
                        <div className="grid sm:grid-cols-2 gap-6 w-full max-w-lg">
                            <a href="mailto:deepakkranjan.s@gmail.com" className="flex flex-col items-center justify-center gap-3 p-6 glass rounded-2xl hover:-translate-y-1 transition-transform border border-border/50 hover:border-primary/50 group">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <Mail className="text-primary" size={24} />
                                </div>
                                <span className="font-medium text-foreground text-sm">deepakkranjan.s@gmail.com</span>
                            </a>

                            <a href="tel:+919114350201" className="flex flex-col items-center justify-center gap-3 p-6 glass rounded-2xl hover:-translate-y-1 transition-transform border border-border/50 hover:border-primary/50 group">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <Phone className="text-primary" size={24} />
                                </div>
                                <span className="font-medium text-foreground text-sm">+91-91143 50201</span>
                            </a>
                        </div>

                        <a
                            href="https://www.linkedin.com/in/deepak-ranjan-sahoo-840180341"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-space font-bold rounded-xl hover:bg-primary/90 transition-all overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                        >
                            <Linkedin size={20} className="relative z-10" />
                            <span className="relative z-10">Connect on LinkedIn</span>
                            <ExternalLink className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform relative z-10" size={18} />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
