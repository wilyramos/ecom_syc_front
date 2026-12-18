// File: frontend/components/store/CtaLink.tsx
// Enlace con aspecto de botón de acción. Mismo diseño que CtaButton (usa Button asChild).

import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaLinkProps = {
    href: string;
    children: ReactNode;
    icon?: ReactNode;
    variant?: "primary" | "outline";
    compact?: boolean;
    target?: string;
    rel?: string;
    className?: string;
};

export default function CtaLink({
    href,
    children,
    icon,
    variant = "primary",
    compact,
    target,
    rel,
    className,
}: CtaLinkProps) {
    return (
        <Button
            asChild
            variant={variant}
            size={compact ? "sm" : "default"}
            className={cn(
                "w-full rounded-full font-semibold",
                compact ? "h-9 text-[11px] md:text-xs" : "h-11 text-sm",
                className
            )}
        >
            <Link href={href} target={target} rel={rel}>
                {icon}
                <span>{children}</span>
            </Link>
        </Button>
    );
}
