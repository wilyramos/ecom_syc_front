import { getProductsMainPage } from "@/src/services/products";
import ProductosList from "./ProductsList";
import Pagination from "../Pagination";
import ProductsFiltersMain from "./ProductsFiltersMain";
import OrdenarPor from "../products/OrdenarPor";
import DrawerFiltersMain from "./DrawerFiltersMain";
import ActiveFiltersChips from "../products/ActiveFiltersChips";
import StoreContainer from "@/components/store/StoreContainer";
import PageHeader from "@/components/store/PageHeader";
import EmptyState from "@/components/store/EmptyState";
import { SearchX } from "lucide-react";

type ProductResultsProps = {
    category?: string;
    priceRange?: string;
    page?: string;
    sort?: string;
    query?: string;
} & Record<string, string | string[] | undefined | number>;

const formatLabel = (text: string) => {
    const clean = text.replace(/-/g, " ");
    return clean.charAt(0).toUpperCase() + clean.slice(1);
};

export default async function ProductResults({
    category,
    priceRange,
    page,
    sort,
    query,
    ...rest
}: ProductResultsProps) {
    const currentPage = page ? parseInt(page, 10) : 1;

    const products = await getProductsMainPage({
        page: currentPage,
        category: category || "",
        priceRange: priceRange || "",
        query: query || "",
        sort: sort || "",
        ...rest,
    });

    if (!products) {
        return (
            <StoreContainer className="py-24">
                <EmptyState title="Error al cargar productos" description="Intenta de nuevo en unos minutos." />
            </StoreContainer>
        );
    }

    const isFallback = products.totalProducts === 0;
    const hasProducts = products.products.length > 0;

    const displayTitle = query
        ? `Resultados para "${query}"`
        : category
            ? formatLabel(category)
            : "Todos los productos";

    const breadcrumbs = [
        { label: "Catálogo", href: "/productos" },
        ...(category ? [{ label: formatLabel(category), href: `/productos?category=${category}` }] : []),
    ];

    return (
        <StoreContainer as="section" className="animate-in fade-in pb-16 duration-700 md:pb-20">
            <PageHeader
                breadcrumbs={breadcrumbs}
                title={displayTitle}
                meta={`${products.totalProducts} ${products.totalProducts === 1 ? "producto" : "productos"}`}
                actions={
                    <div className="hidden items-center gap-3 text-sm md:flex">
                        <span className="font-medium text-[var(--color-text-tertiary)]">Ordenar por</span>
                        <OrdenarPor pathname="/productos" />
                    </div>
                }
            />

            {!isFallback && (
                <div className="flex flex-col gap-6 md:flex-row lg:gap-10">
                    {/* SIDEBAR DE FILTROS (escritorio) */}
                    <aside className="hidden w-56 shrink-0 md:block lg:w-64">
                        <div className="sticky top-36">
                            <ProductsFiltersMain filters={products.filters || null} />
                        </div>
                    </aside>

                    <div className="flex min-w-0 flex-1 flex-col">
                        {/* TOOLBAR MÓVIL: filtros y orden */}
                        <div className="sticky top-24 z-10 -mx-4 mb-6 flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]/90 px-4 py-3 backdrop-blur-xl md:hidden">
                            <DrawerFiltersMain filters={products?.filters || null} />
                            <OrdenarPor pathname="/productos" />
                        </div>

                        <div className="mb-6">
                            <ActiveFiltersChips />
                        </div>

                        {hasProducts && (
                            <div className="flex flex-col gap-12">
                                <ProductosList products={products.products} />

                                <div className="border-t border-[var(--color-border-subtle)] pt-8">
                                    <Pagination
                                        currentPage={products.currentPage}
                                        totalPages={products.totalPages}
                                        limit={24}
                                        pathname="/productos"
                                        queryParams={{
                                            category,
                                            priceRange,
                                            sort,
                                            query,
                                            ...rest,
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* SIN RESULTADOS: estado vacío + recomendaciones */}
            {isFallback && (
                <div className="flex flex-col gap-12">
                    <EmptyState
                        icon={<SearchX className="h-6 w-6" />}
                        title="Sin resultados"
                        description="No encontramos lo que buscas. Prueba ajustando los filtros o usando términos más generales."
                    />

                    {hasProducts && (
                        <div className="flex flex-col gap-6">
                            <h2 className="text-center text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-text-tertiary)]">
                                Recomendaciones para ti
                            </h2>
                            <ProductosList products={products.products} />
                        </div>
                    )}
                </div>
            )}
        </StoreContainer>
    );
}
