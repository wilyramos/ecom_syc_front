"use client";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Menu, User, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { CategoryResponse } from "@/src/schemas/category.schema";
import type { Collection } from "@/src/schemas/collection.schema";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { buildCategoryTree } from "@/src/lib/category-tree";

interface Props {
    categories: CategoryResponse[];
    collections?: Collection[];
}

const mainLinks = [
    { href: "/nosotros", label: "Nosotros" },
    { href: "/soporte-tecnico", label: "Soporte Técnico" },
    { href: routes.catalog(), label: "Catálogo General" },
];

const sectionTitle =
    "mb-2 ml-2 text-[10px] font-bold uppercase text-[var(--color-text-tertiary)]";

export default function ButtonShowSheetMobile({ categories, collections = [] }: Props) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const tree = useMemo(() => buildCategoryTree(categories), [categories]);

    const close = () => setOpen(false);

    // Cierra al cambiar de ruta; el onClick de cada link cubre el caso
    // de navegar solo por query params (ej. /productos?category=...)
    useEffect(() => setOpen(false), [pathname]);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    aria-label="Abrir menú"
                    className="p-2 text-[var(--color-text-primary)] outline-none transition-transform hover:bg-[var(--color-surface-hover)] active:scale-95"
                >
                    <Menu size={26} strokeWidth={1.5} />
                </Button>
            </SheetTrigger>

            <SheetContent
                side="left"
                className="flex h-full flex-col overflow-hidden border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] p-0"
            >
                <SheetHeader className="border-b border-[var(--color-border-subtle)] px-4 py-3 text-left">
                    <SheetTitle className="sr-only">Menú</SheetTitle>
                </SheetHeader>

                <ScrollArea className="flex-1">
                    {/* Enlaces principales */}
                    <nav className="mb-6 grid gap-1" aria-label="Principal">
                        {mainLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={close}
                                    className={cn(
                                        "px-4 py-2.5 text-[14px] font-bold uppercase tracking-tight transition-colors",
                                        isActive
                                            ? "bg-[var(--color-accent)] text-[var(--color-text-inverse)]"
                                            : "text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Categorías */}
                    <div className="px-2 pb-6">
                        <h3 className={sectionTitle}>Categorías</h3>
                        <div className="space-y-1">
                            {tree.map(({ category, children }) => {
                                const href = routes.catalog({ category: category.slug });

                                if (children.length === 0) {
                                    return (
                                        <Link
                                            key={category._id}
                                            href={href}
                                            onClick={close}
                                            className="block rounded-md p-3 text-[14px] font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-secondary)]"
                                        >
                                            {category.nombre}
                                        </Link>
                                    );
                                }

                                return (
                                    <details key={category._id} className="group">
                                        <summary className="flex cursor-pointer list-none items-center justify-between rounded-md p-3 transition-colors hover:bg-[var(--color-bg-secondary)] [&::-webkit-details-marker]:hidden">
                                            <span className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                                                {category.nombre}
                                            </span>
                                            <ChevronRight
                                                size={14}
                                                className="text-[var(--color-text-secondary)] transition-transform group-open:rotate-90"
                                            />
                                        </summary>

                                        <div className="ml-3 space-y-1 border-l border-[var(--color-border-subtle)] py-1 pl-3">
                                            <Link
                                                href={href}
                                                onClick={close}
                                                className="block rounded-md px-3 py-2 text-[13px] font-semibold text-[var(--color-accent)] hover:bg-[var(--color-bg-secondary)]"
                                            >
                                                Ver todo
                                            </Link>
                                            {children.map((sub) => (
                                                <Link
                                                    key={sub._id}
                                                    href={routes.catalog({ category: sub.slug })}
                                                    onClick={close}
                                                    className="block rounded-md px-3 py-2 text-[13px] font-medium text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-accent)]"
                                                >
                                                    {sub.nombre}
                                                </Link>
                                            ))}
                                        </div>
                                    </details>
                                );
                            })}
                        </div>
                    </div>

                    {/* Colecciones */}
                    {collections.length > 0 && (
                        <div className="px-2 pb-10">
                            <h3 className={sectionTitle}>Colecciones</h3>
                            <div className="space-y-1">
                                {collections.map((col) => (
                                    <Link
                                        key={col._id}
                                        href={`/colecciones/${col.slug}`}
                                        onClick={close}
                                        className="block rounded-md p-3 text-[14px] font-semibold transition-colors hover:bg-[var(--color-bg-secondary)]"
                                        style={{ color: col.color?.trim() || "var(--color-text-primary)" }}
                                    >
                                        {col.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </ScrollArea>

                <div className="mt-auto border-t border-[var(--color-border-subtle)] p-6">
                    <Button
                        asChild
                        variant="primary"
                        className="w-full bg-[var(--color-accent)] text-[var(--color-text-inverse)] hover:bg-[var(--color-accent-hover)]"
                    >
                        <Link href="/auth/login" onClick={close} className="flex items-center justify-center gap-2">
                            <User className="h-4 w-4" />
                            Iniciar Sesión / Registrarse
                        </Link>
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}