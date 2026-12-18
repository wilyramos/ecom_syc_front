// File: frontend/components/store/StoreContainer.tsx
// Contenedor horizontal único de la tienda: mismo ancho máximo y mismos
// márgenes laterales en todas las páginas del cliente.

import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type StoreContainerProps = HTMLAttributes<HTMLElement> & {
    as?: ElementType;
    children?: ReactNode;
};

export default function StoreContainer({
    as: Tag = "div",
    className,
    ...props
}: StoreContainerProps) {
    return (
        <Tag
            className={cn(
                "mx-auto w-full max-w-screen-2xl px-4 md:px-8 xl:px-12",
                className
            )}
            {...props}
        />
    );
}
