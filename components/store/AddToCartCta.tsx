"use client";

// File: frontend/components/store/AddToCartCta.tsx
// Botón de "agregar al carrito": usa CtaButton y solo decide icono y texto según el estado.

import { ShoppingCart, Loader2 } from "lucide-react";
import type { MouseEvent } from "react";
import CtaButton from "@/components/store/CtaButton";
import { Plus } from "lucide-react";

export type AddToCartState = "ready" | "variants" | "out" | "loading";

const LABEL: Record<AddToCartState, string> = {
    ready: "Agregar al carrito",
    variants: "Ver opciones",
    out: "Sin stock",
    loading: "Agregando...",
};

type AddToCartCtaProps = {
    state: AddToCartState;
    onClick?: (e: MouseEvent<HTMLButtonElement>) => unknown;
    disabled?: boolean;
    compact?: boolean;
};

export default function AddToCartCta({ state, onClick, disabled, compact }: AddToCartCtaProps) {
    const iconClass = compact ? "h-3.5 w-3.5" : "h-4 w-4";

    const icon =
        state === "loading" ? <Loader2 className={`${iconClass} animate-spin`} /> :
        state === "variants" ? <ShoppingCart className={iconClass} /> :
        state === "ready" ? <Plus className={iconClass} /> :
        null;

    return (
        <CtaButton
            onClick={onClick}
            disabled={disabled || state === "loading" || state === "out"}
            variant={state === "out" ? "outline" : "primary"}
            compact={compact}
            icon={icon}
            className="bg-red-600 text-white hover:bg-red-700 disabled:bg-muted disabled:text-muted-foreground"
        >
            {LABEL[state]}
        </CtaButton>
    );
}
