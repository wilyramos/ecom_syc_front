// File: frontend/components/store/StoreSection.tsx
// Sección de la tienda con ritmo vertical fijo y contenedor incluido.
// Úsala para cada bloque de una página para que el espaciado sea igual en todo el sitio.

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import StoreContainer from "./StoreContainer";

type StoreSectionProps = HTMLAttributes<HTMLElement> & {
    /** Fondo de la sección: blanco (default) o gris suave para separar bloques */
    tone?: "default" | "muted";
    /** Clases para el contenedor interno (ancho/padding) */
    containerClassName?: string;
    children: ReactNode;
};

export default function StoreSection({
    tone = "default",
    className,
    containerClassName,
    children,
    ...props
}: StoreSectionProps) {
    return (
        <section
            className={cn(
                "py-6 md:py-8",
                tone === "muted" && "bg-[var(--color-bg-secondary)]",
                className
            )}
            {...props}
        >
            <StoreContainer className={containerClassName}>{children}</StoreContainer>
        </section>
    );
}
