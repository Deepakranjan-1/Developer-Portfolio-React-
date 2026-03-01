"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

export function AnimatedBackground() {
    const { theme } = useTheme();

    return (
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: theme === "dark" ? [0.3, 0.5, 0.3] : [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: theme === "dark" ? [0.2, 0.4, 0.2] : [0.05, 0.1, 0.05],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]"
            />

            {/* Grid Overlay */}
            <div
                className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"
                style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)" }}
            />
        </div>
    );
}
