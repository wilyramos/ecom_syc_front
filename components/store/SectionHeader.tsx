// File: frontend/components/store/SectionHeader.tsx
// Encabezado estándar de sección (título + etiqueta + enlace "Ver todo").
// Reemplaza a HeaderConTituloConControles.

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
    title: ReactNode;
    label?: string;
    description?: string;
    actionHref?: string;
    actionLabel?: string;
    className?: string;
};

export default function SectionHeader({
    title,
    label,
    description,
    actionHref,
    actionLabel = "Ver todo",
    className,
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                "mb-4 md:mb-5 flex items-end justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-2.5",
                className
            )}
        >
            <div className="flex min-w-0 flex-col gap-1">
                {label && (
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-accent)]">
                        {label}
                    </span>
                )}
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-[var(--color-text-primary)]">
                    {title}
                </h2>
                {description && (
                    <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
                )}
            </div>

            {actionHref && (
                <Link
                    href={actionHref}
                    className="group flex shrink-0 items-center gap-0.5 text-sm font-semibold text-[var(--color-accent)] transition-opacity hover:opacity-80"
                >
                    <span>{actionLabel}</span>
                    <ChevronRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                </Link>
            )}
        </div>
    );
}
