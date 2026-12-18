// File: frontend/components/store/EmptyState.tsx
// Estado vacío reutilizable (sin resultados, sin datos, error suave). Basado en el Empty de shadcn/ui.

import type { ReactNode } from "react";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
    icon?: ReactNode;
    title: string;
    description?: string;
    action?: ReactNode;
    className?: string;
};

export default function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
    return (
        <Empty className={cn("rounded-2xl border-[var(--color-border-default)] bg-[var(--color-bg-secondary)]", className)}>
            <EmptyHeader>
                {icon && <EmptyMedia variant="icon">{icon}</EmptyMedia>}
                <EmptyTitle className="text-lg md:text-xl font-bold text-[var(--color-text-primary)]">{title}</EmptyTitle>
                {description && (
                    <EmptyDescription className="text-sm text-[var(--color-text-secondary)]">{description}</EmptyDescription>
                )}
            </EmptyHeader>
            {action && <EmptyContent>{action}</EmptyContent>}
        </Empty>
    );
}
