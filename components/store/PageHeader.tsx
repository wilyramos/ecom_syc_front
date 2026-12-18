// File: frontend/components/store/PageHeader.tsx
// Cabecera estándar de página: migas de pan, título, descripción y acciones opcionales.

import type { ReactNode } from "react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
    title: ReactNode;
    breadcrumbs?: { label: string; href: string }[];
    description?: string;
    /** Texto pequeño bajo el título, p. ej. "24 modelos" */
    meta?: string;
    /** Acciones a la derecha (botones, selects de orden, etc.) */
    actions?: ReactNode;
    className?: string;
};

export default function PageHeader({
    title,
    breadcrumbs,
    description,
    meta,
    actions,
    className,
}: PageHeaderProps) {
    return (
        <header className={cn("flex flex-col gap-3 pb-4 md:pb-5", className)}>
            {breadcrumbs && breadcrumbs.length > 0 && (
                <Breadcrumbs items={breadcrumbs} className="px-0 text-[var(--color-text-tertiary)]" />
            )}

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="flex min-w-0 flex-col gap-2">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-[var(--color-text-primary)]">
                        {title}
                    </h1>
                    {meta && (
                        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-tertiary)]">
                            {meta}
                        </p>
                    )}
                    {description && (
                        <p className="max-w-2xl text-sm md:text-base text-[var(--color-text-secondary)]">
                            {description}
                        </p>
                    )}
                </div>

                {actions && <div className="flex shrink-0 items-center gap-3">{actions}</div>}
            </div>
        </header>
    );
}
