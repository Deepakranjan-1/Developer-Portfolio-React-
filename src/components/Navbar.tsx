"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/utils/cn";

const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

export function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = React.useState(false);
    const [activeSection, setActiveSection] = React.useState("");

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    React.useEffect(() => {
        const handleScroll = () => {
            const sections = navItems.map((item) => item.name.toLowerCase());
            for (const section of sections.reverse()) {
                const el = document.getElementById(section);
                if (el && window.scrollY >= el.offsetTop - 200) {
                    setActiveSection(section);
                    return;
                }
            }
            setActiveSection("");
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 inset-x-0 z-50 flex justify-center mt-4 px-4 sm:px-6"
        >
            <nav className="flex items-center gap-4 sm:gap-8 px-6 py-3 rounded-full glass-panel mx-auto group">
                <a href="#hero" className="font-space font-bold text-xl tracking-tight text-glow">
                    Port<span className="text-primary">folio</span>
                </a>

                <div className="hidden md:flex items-center gap-1 sm:gap-2">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="relative px-3 py-1.5 text-sm font-medium transition-colors hover:text-primary"
                        >
                            {activeSection === item.name.toLowerCase() && (
                                <motion.span
                                    layoutId="activeSection"
                                    className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-full"
                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{item.name}</span>
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                </div>
            </nav>
        </motion.header>
    );
}
