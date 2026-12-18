"use client";

// File: frontend/components/collections/CollectionLayout.tsx

import type { CatalogResponse } from "@/src/schemas/catalog";
import StoreContainer from "@/components/store/StoreContainer";
import EmptyState from "@/components/store/EmptyState";
import CollectionHero from "./CollectionHero";
import CollectionSidebar from "./Collectionsidebar";
import CollectionMobileFilters from "./CollectionMobileFilters";
import CatalogMobileSort from "@/components/catalog/CatalogMobileSort";
import CatalogGrid from "@/components/catalog/CatalogGrid";
import CatalogPagination from "@/components/catalog/CatalogPagination";

interface Props {
    products:   CatalogResponse["products"];
    filters:    CatalogResponse["filters"];
    pagination: CatalogResponse["pagination"];
    context:    CatalogResponse["context"];
    isFallback: boolean;
}

export default function CollectionLayout({
    products,
    filters,
    pagination,
    context,
    isFallback,
}: Props) {
    const isEmpty = pagination.totalItems === 0;

    return (
        <>
            <CollectionHero context={context} />

            <StoreContainer as="section" className="pb-16 md:pb-20 pt-6 md:pt-8">
                <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-4 mb-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-tertiary)]">
                        {isEmpty
                            ? "Sin productos en esta colección"
                            : `${pagination.totalItems} producto${pagination.totalItems !== 1 ? "s" : ""}`}
                    </p>
                </div>

                {isEmpty ? (
                    <EmptyState
                        title="Sin productos por ahora"
                        description="No hay productos disponibles con los filtros seleccionados."
                    />
                ) : (
                    <div className="relative flex flex-col gap-10 lg:flex-row xl:gap-14">
                        <aside className="hidden w-48 shrink-0 lg:block xl:w-56">
                            <div className="sticky top-36">
                                <CollectionSidebar filters={filters} />
                            </div>
                        </aside>

                        <div className="flex min-w-0 flex-1 flex-col">
                            <div className="sticky top-24 z-10 -mx-4 mb-6 flex items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]/90 px-4 py-3 backdrop-blur-xl lg:hidden md:-mx-8 md:px-8">
                                <CollectionMobileFilters filters={filters} />
                                <CatalogMobileSort />
                            </div>

                            <CatalogGrid products={products} isFallback={isFallback} />

                            {!isFallback && pagination.totalPages > 1 && (
                                <nav
                                    aria-label="Paginación"
                                    className="mt-10 border-t border-[var(--color-border-subtle)] pt-8"
                                >
                                    <CatalogPagination
                                        currentPage={pagination.currentPage}
                                        totalPages={pagination.totalPages}
                                    />
                                </nav>
                            )}
                        </div>
                    </div>
                )}
            </StoreContainer>
        </>
    );
}
