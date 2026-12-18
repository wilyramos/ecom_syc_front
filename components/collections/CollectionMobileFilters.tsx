"use client";

// File: frontend/components/collections/CollectionMobileFilters.tsx

import { Button } from "@/components/ui/button";
import { useCollectionNav } from "./hooks/useCollectionNav";
import CollectionSidebar from "@/components/catalog/CatalogSidebar";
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

export default function CollectionMobileFilters({ filters }: Props) {
    const { hasFilters, clearFilters } = useCollectionNav();

    return (
        <Drawer>
            <DrawerTrigger asChild>
                <Button variant="ghost" className="lg:hidden flex items-center gap-2 px-3 py-2 text-[13px] font-medium rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-primary)]-secondary active:scale-95 outline-none">
                    <ListFilter className="w-4 h-4 text-[var(--color-text-tertiary)]" />
                    Filtros
                    {hasFilters && (
                        <span className="w-1.5 h-1.5 rounded-full bg-action-cta ml-1 animate-pulse" />
                    )}
                </Button>
            </DrawerTrigger>

            <DrawerContent className="h-[88vh] bg-[var(--color-bg-primary)] flex flex-col border-t border-[var(--color-border-subtle)]">
                <DrawerHeader className="px-4 py-3 flex items-center justify-between border-b border-[var(--color-border-subtle)] shrink-0">
                    <DrawerTitle className="text-sm font-semibold text-[var(--color-text-primary)]">
                        Filtros
                    </DrawerTitle>
                    <div className="flex items-center gap-4">
                        {hasFilters && (
                            <Button variant="ghost"
                                onClick={clearFilters}
                                className="text-[12px] font-semibold text-[var(--color-text-tertiary)] hover:text-[var(--color-accent)] transition-colors outline-none"
                            >
                                Limpiar todo
                            </Button>
                        )}
                        <DrawerClose asChild>
                            <Button variant="ghost" className="p-1.5 rounded-md text-[var(--color-text-tertiary)] hover:bg-[var(--color-bg-primary)]-secondary hover:text-[var(--color-text-primary)] transition-colors outline-none">
                                <X className="w-4 h-4" />
                            </Button>
                        </DrawerClose>
                    </div>
                </DrawerHeader>

                <div className="flex-1 overflow-y-auto px-4 py-3 scrollbar-thin scrollbar-thumb-border">
                    <CollectionSidebar filters={filters} />
                </div>
            </DrawerContent>
        </Drawer>
    );
}