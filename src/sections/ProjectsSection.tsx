"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

type ProjectCategory = "All" | "Web" | "UI/UX" | "Python";

const projects = [
    {
        id: 1,
        title: "Simple Calculator App",
        category: "Web",
        img: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=2000&auto=format&fit=crop", // generic placeholder
        desc: "A lightweight, responsive calculator application built with vanilla JavaScript. Supports basic arithmetic operations including addition, subtraction, multiplication, and division. Designed with clean UI and intuitive touch/click interactions. Improved DOM manipulation skills and user input handling.",
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Deepakranjan-1/Simple-Calculator.git"
    },
    {
        id: 2,
        title: "To-Do List Web App",
        category: "Web",
        img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2144&auto=format&fit=crop",
        desc: "A fully interactive to-do list with the ability to add, delete, and mark tasks as completed. Features local storage persistence so tasks remain available across sessions. Demonstrates effective state management and event-driven UI updates. Focus on responsive layout and user experience.",
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Deepakranjan-1/To-Do-List.git"
    },
    {
        id: 3,
        title: "AURA E-Commerce Platform",
        category: "UI/UX",
        img: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2089&auto=format&fit=crop",
        desc: "An e-commerce web application prototype with modern UI and product interactions. Includes dynamic product listing, add-to-cart functionality, and scalable component structure. Emphasis on reusable components, responsive design, and product layout flows inspired by real online marketplaces.",
        tags: ["React.js", "CSS Modules"],
        github: "https://github.com/Deepakranjan-1/AURA-ECommerce.git"
    },
    {
        id: 4,
        title: "Connect Four Game",
        category: "Python",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX16g5fqNN6bbueTw0ZKcSxbCTf0pysMu-0g&s",
        desc: "A classic Connect Four game implementation using Python. Features a grid-based game board, win condition logic, and user interaction via a command or simple GUI. Demonstrates algorithm design, game state handling, input validation, and strategic planning logic.",
        tags: ["Python", "Algorithms", "Game Logic"],
        github: "https://github.com/Deepakranjan-1/Connect-Four-Game.git"
    },
    {
        id: 5,
        title: "Paradise Nursery App",
        category: "Web",
        img: "https://nurserykart.in/cdn/shop/articles/Cover_1.jpg?v=1740072977",
        desc: "A shopping application designed to showcase a plant nursery e-commerce experience. Includes product browsing, cart interaction, and filterable categories. Focus on clean UI, React component composition, and shopping cart state architecture. Highlights UI design and frontend data flow.",
        tags: ["React.js", "JavaScript", "CSS"],
        github: "https://github.com/Deepakranjan-1/Paradise-Nursery-Shopping-Application.git"
    },
    {
        id: 6,
        title: "AI-Enhanced Projects",
        category: "Python",
        img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop",
        desc: "A collection of hackathon projects centered around AI integration, including career recommendation logic and real-time interactive interfaces. Highlights backend integration patterns, API orchestration, and user-centric UI enhancements.",
        tags: ["React.js", "Backend API", "AI Services"],
        github: "https://github.com/Deepakranjan-1" // Assuming to root as not provided specifically
    }
];

const categories: ProjectCategory[] = ["All", "Web", "UI/UX", "Python"];

export function ProjectsSection() {
    const [filter, setFilter] = useState<ProjectCategory>("All");

    const filteredProjects = projects.filter(
        (project) => filter === "All" || project.category === filter
    );

    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            <div className="container px-4 sm:px-6 mx-auto">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <h2 className="text-3xl md:text-5xl font-space font-bold tracking-tight mb-4 text-glow">
                            Featured <span className="text-primary">Work</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mx-auto mb-8" />
                        <p className="text-foreground/70 text-lg">
                            A selection of my recent hackathon builds, academic projects, and web development applications.
                        </p>
                    </motion.div>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors ${filter === category ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground glass"
                                }`}
                        >
                            {filter === category && (
                                <motion.span
                                    layoutId="bubble"
                                    className="absolute inset-0 bg-primary z-0 rounded-full"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">{category}</span>
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <motion.div layout className="grid md:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative rounded-2xl overflow-hidden glass-panel border border-border/50 hover:border-primary/50 transition-colors"
                            >
                                {/* Image Container */}
                                <div className="relative h-[250px] overflow-hidden">
                                    <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                                    <img
                                        src={project.img}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center gap-4">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass border-primary/50 text-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors hover:scale-110">
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-2xl font-space font-bold text-foreground">{project.title}</h3>
                                        <span className="text-xs font-medium uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">
                                            {project.category}
                                        </span>
                                    </div>
                                    <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                                        {project.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="text-xs font-medium text-foreground/60 bg-foreground/5 dark:bg-white/5 px-3 py-1 rounded-full border border-border/50">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
