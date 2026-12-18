"use client";

import { Button } from "@/components/ui/button";
import { useCatalogNav } from "./hooks/useCatalogNav";
import CatalogSidebar from "./CatalogSidebar";
import type { CatalogFilters } from "@/src/schemas/catalog";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
    DrawerClose,
} from "@/components/ui/drawer";
import { ListFilter, X } from "lucide-react";

interface Props {
    filters: CatalogFilters;
}

export default function CatalogMobileFilters({ filters }: Props) {
    const { hasFilters, clearFilters } = useCatalogNav();

    return (
        <Drawer>
            {/* Trigger */}
            <DrawerTrigger asChild>
                <Button variant="ghost"
                    className="
                        lg:hidden
                        flex items-center gap-2
                        px-3 py-2
                        text-[13px]
                        rounded-md
                        border border-[var(--color-border-subtle)]
                        bg-[var(--color-bg-primary)]
                        text-[var(--color-text-primary)]
                        transition-colors
                        hover:bg-[var(--color-bg-secondary)]
                    "
                >
                    <ListFilter className="w-4 h-4 text-[var(--color-text-secondary)]" />
                    Filtros

                    {hasFilters && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-warm)] ml-1" />
                    )}
                </Button>
            </DrawerTrigger>

            {/* Drawer */}
            <DrawerContent
                className="
                    h-[88vh]
                    bg-[var(--color-bg-primary)]
                    flex flex-col
                    border-t border-[var(--color-border-subtle)]
                "
            >
                {/* Header */}
                <DrawerHeader
                    className="
                        px-4 py-3
                        flex items-center justify-between
                        border-b border-[var(--color-border-subtle)]
                        shrink-0
                    "
                >
                    <DrawerTitle className="text-sm font-medium text-[var(--color-text-primary)]">
                        Filtros
                    </DrawerTitle>

                    <div className="flex items-center gap-2">
                        {hasFilters && (
                            <Button variant="ghost"
                                onClick={clearFilters}
                                className="
                                    text-[12px]
                                    text-[var(--color-text-tertiary)]
                                    hover:text-[var(--color-text-primary)]
                                    transition-colors
                                "
                            >
                                Limpiar
                            </Button>
                        )}

                        <DrawerClose asChild>
                            <Button variant="ghost"
                                className="
                                    p-1.5
                                    rounded-md
                                    text-[var(--color-text-tertiary)]
                                    hover:bg-[var(--color-bg-secondary)]
                                    transition-colors
                                "
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </DrawerClose>
                    </div>
                </DrawerHeader>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-4 py-3">
                    <CatalogSidebar filters={filters} />
                </div>
            </DrawerContent>
        </Drawer>
    );
}