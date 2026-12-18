"use client";

// File: frontend/components/catalog/CatalogLayout.tsx
import type { CatalogResponse } from "@/src/schemas/catalog";
import StoreContainer from "@/components/store/StoreContainer";
import CatalogHeader, { TitlePart } from "./CatalogHeader";
import CatalogSidebar from "./CatalogSidebar";
import CatalogMobileFilters from "./CatalogMobileFilters";
import CatalogGrid from "./CatalogGrid";
import CatalogPagination from "./CatalogPagination";
import CatalogMobileSort from "./CatalogMobileSort";

interface CatalogLayoutProps {
    products: CatalogResponse['products'];
    filters: CatalogResponse['filters'];
    pagination: CatalogResponse['pagination'];
    context: CatalogResponse['context'];
    isFallback: boolean;
}

export default function CatalogLayout({
    products,
    filters,
    pagination,
    context,
    isFallback
}: CatalogLayoutProps) {

    const getTitle = (): TitlePart[] => {
        if (context.searchQuery) {
            return [
                { text: "Resultados para" },
                { text: `"${context.searchQuery}"`, italic: true },
            ];
        }

        const parts: TitlePart[] = [];
        if (context.categoryName) parts.push({ text: context.categoryName });
        if (context.brandName) parts.push({ text: context.brandName, italic: true });
        if (context.lineName) parts.push({ text: context.lineName, italic: true });

        return parts.length > 0 ? parts : [{ text: "Catálogo" }];
    };

    // El inicio lo añade el componente Breadcrumbs, no se repite aquí
    const breadcrumbs = [{ label: "Catálogo", href: "/catalogo" }];
    if (context.categoryName) breadcrumbs.push({ label: context.categoryName, href: "#" });
    if (context.brandName) breadcrumbs.push({ label: context.brandName, href: "#" });

    return (
        <StoreContainer as="section" className="pb-10 md:pb-12 animate-in fade-in duration-700">
            <CatalogHeader
                title={getTitle()}
                totalProducts={pagination.totalItems}
                breadcrumbs={breadcrumbs}
            />

            <div className="relative flex flex-col gap-6 lg:flex-row xl:gap-10">
                {/* SIDEBAR DE FILTROS (solo escritorio) */}
                <aside className="hidden w-48 shrink-0 lg:block xl:w-56">
                    <div className="sticky top-36">
                        <div className="mb-6 border-b border-[var(--color-border-subtle)] pb-4">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-text-tertiary)]">
                                Filtros
                            </span>
                        </div>
                        <CatalogSidebar filters={filters} />
                    </div>
                </aside>

                <div className="flex min-w-0 flex-1 flex-col">
                    {/* TOOLBAR MÓVIL: filtros y orden, fija al hacer scroll */}
                    <div className="sticky top-24 z-20 -mx-4 mb-6 flex items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]/90 px-4 py-3 backdrop-blur-xl lg:hidden md:-mx-8 md:px-8">
                        <CatalogMobileFilters filters={filters} />
                        <CatalogMobileSort />
                    </div>

                    <div className="min-h-[480px]">
                        <CatalogGrid products={products} isFallback={isFallback} />
                    </div>

                    {!isFallback && pagination.totalPages > 1 && (
                        <nav
                            aria-label="Paginación"
                            className="mt-10 border-t border-[var(--color-border-subtle)] pt-6"
                        >
                            <CatalogPagination
                                currentPage={pagination.currentPage}
                                totalPages={pagination.totalPages}
                            />
                        </nav>
                    )}
                </div>
            </div>
        </StoreContainer>
    );
}
