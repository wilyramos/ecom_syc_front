"use client";

// File: frontend/components/store/CtaButton.tsx
// Botón de acción principal de la tienda. Todos los CTA (carrito, WhatsApp, pagar, etc.)
// usan este componente para tener exactamente el mismo diseño.

import type { MouseEvent, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaButtonProps = {
    children: ReactNode;
    icon?: ReactNode;
    onClick?: (e: MouseEvent<HTMLButtonElement>) => unknown;
    disabled?: boolean;
    /** primary = acción principal (por defecto). outline = estado secundario, p. ej. sin stock */
    variant?: "primary" | "outline";
    /** Versión compacta para tarjetas de producto */
    compact?: boolean;
    className?: string;
};

export default function CtaButton({
    children,
    icon,
    onClick,
    disabled,
    variant = "primary",
    compact,
    className,
}: CtaButtonProps) {
    return (
        <Button
            type="button"
            onClick={onClick}
            disabled={disabled}
            variant={variant}
            size={compact ? "sm" : "default"}
            className={cn(
                "w-full rounded-full font-semibold",
                compact ? "h-9 text-[11px] md:text-xs" : "h-11 text-sm",
                className
            )}
        >
            {icon}
            <span>{children}</span>
        </Button>
    );
}
