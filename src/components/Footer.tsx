import React from "react";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-border/10 bg-black/5 dark:bg-white/5 relative overflow-hidden py-12">
            <div className="container px-4 sm:px-6 mx-auto flex flex-col items-center justify-between gap-6 md:flex-row">

                {/* Brand / Name */}
                <div className="flex flex-col items-center md:items-start">
                    <a href="#hero" className="font-space font-bold text-2xl tracking-tight text-glow mb-2">
                        Port<span className="text-primary">folio</span>
                    </a>
                    <p className="text-sm text-foreground/50 font-medium">
                        &copy; {currentYear} Handcrafted with React & Next.js
                    </p>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-4">
                    <SocialLink href="https://github.com/Deepakranjan-1" icon={<Github size={20} />} label="GitHub" />
                    <SocialLink href="https://www.linkedin.com/in/deepak-ranjan-sahoo-840180341" icon={<Linkedin size={20} />} label="LinkedIn" />
                    <SocialLink href="mailto:deepakkranjan.s@gmail.com" icon={<Mail size={20} />} label="Email" />
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <a
            href={href}
            aria-label={label}
            className="p-2 rounded-full glass border border-border/50 text-foreground/70 hover:text-primary hover:border-primary/50 transition-all hover:scale-110"
        >
            {icon}
        </a>
    );
}
