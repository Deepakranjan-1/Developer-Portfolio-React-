"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

export function ThemeToggle() {
    const { setTheme, theme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="w-10 h-10" />;
    }

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="relative inline-flex items-center justify-center p-2 rounded-full glass hover:bg-black/5 dark:hover:bg-white/10 transition-colors z-50 overflow-hidden"
            aria-label="Toggle theme"
        >
            <div className="relative w-6 h-6 flex items-center justify-center">
                <Moon
                    className={`absolute transition-all duration-300 ease-in-out ${theme === "dark"
                            ? "opacity-0 rotate-90 scale-50"
                            : "opacity-100 rotate-0 scale-100"
                        } text-foreground`}
                    size={20}
                />
                <Sun
                    className={`absolute transition-all duration-300 ease-in-out ${theme === "dark"
                            ? "opacity-100 rotate-0 scale-100"
                            : "opacity-0 -rotate-90 scale-50"
                        } text-foreground`}
                    size={20}
                />
            </div>
        </motion.button>
    );
}
