// File: frontend/components/store/ProductGrid.tsx
// Grilla responsive única para listados de productos.
// variant "full": ocupa todo el ancho. variant "withSidebar": deja espacio al panel de filtros.

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ProductGridProps = {
    children: ReactNode;
    variant?: "full" | "withSidebar";
    className?: string;
};

const columns = {
    full: "grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
    withSidebar: "grid-cols-2 md:grid-cols-3 2xl:grid-cols-4",
};

export default function ProductGrid({ children, variant = "full", className }: ProductGridProps) {
    return (
        <div
            className={cn(
                "grid gap-x-2.5 gap-y-5 md:gap-x-4 md:gap-y-7 animate-in fade-in duration-500",
                columns[variant],
                className
            )}
        >
            {children}
        </div>
    );
}
