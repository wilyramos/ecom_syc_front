"use client";

import { ReactNode, useState, useEffect } from "react";

export default function NavBarClient({ children }: { children: ReactNode }) {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 0);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        // id requerido por ButtonSearchMobile para calcular su offset
        <div id="navbar-fixed" className="fixed left-0 top-0 z-50 w-full">
            {/* Aviso superior */}
            <div
                className={`overflow-hidden transition-all duration-300 ${
                    isScrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
                }`}
            >
                <div className="bg-[var(--color-accent)] text-[var(--color-text-inverse)]">
                    <div className="flex items-center justify-center px-4 py-1">
                        <p className="text-[10px] font-medium tracking-wide md:text-xs">
                            Equipos iPhone con{" "}
                            <span className="font-bold uppercase text-white">garantía</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Navbar */}
            <div
                className={`border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] transition-shadow duration-300 ${
                    isScrolled ? "shadow-sm" : ""
                }`}
            >
                {children}
            </div>
        </div>
    );
}