import { Metadata } from "next";
import { getProductsMainPage } from "@/src/services/products";
import ProductCard from "@/components/home/product/ProductCard";
import ProductGrid from "@/components/store/ProductGrid";
import StoreSection from "@/components/store/StoreSection";
import PageHeader from "@/components/store/PageHeader";
import EmptyState from "@/components/store/EmptyState";
import Pagination from "@/components/ui/data-pagination";
import { SearchX } from "lucide-react";

// 1. Tipado de Props (Next.js 15 utiliza Promesas para params)
interface SearchPageProps {
    searchParams: Promise<{ [key: string]: string | undefined }>;
}

// 2. GENERATE METADATA: SEO Dinámico para Google
// Permite que cada combinación de búsqueda/categoría tenga su propio título e indexación
export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
    const params = await searchParams;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";

    const query = params.q ? `Resultados para "${params.q}"` : "Catálogo de Productos";
    const category = params.category ? ` en ${params.category}` : "";
    const page = params.page ? ` - Página ${params.page}` : "";

    return {
        title: `${query}${category}${page} | S&C Mobile`,
        description: `Encuentra los mejores productos de ${query}${category}. Calidad, garantía oficial y envíos a todo el país.`,
        alternates: {
            canonical: `${baseUrl}/search`, // Agrupa la autoridad de todas las páginas de búsqueda en la principal
        },
        robots: {
            // Evitamos indexar búsquedas internas muy profundas o vacías para ahorrar "Crawl Budget"
            index: true,
            follow: true,
        },
        openGraph: {
            title: `${query} | S&C Mobile`,
            description: `Explora nuestra selección de productos.`,
            url: `${baseUrl}/search`,
            type: "website",
        },
    };
}

// 3. SERVER COMPONENT PRINCIPAL
export default async function SearchPage({ searchParams }: SearchPageProps) {
    const params = await searchParams;

    // Ejecución del Fetch Único (Single Fetch)
    const data = await getProductsMainPage({
        page: Number(params.page) || 1,
        limit: 24,
        query: params.q,
        category: params.category,
        priceRange: params.priceRange,
        sort: params.sort,
        ...params, // Atributos dinámicos
    });

    if (!data) {
        return (
            <StoreSection>
                <EmptyState
                    title="Error al cargar los productos"
                    description="Por favor, intenta de nuevo más tarde."
                />
            </StoreSection>
        );
    }

    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": params.q ? `Búsqueda: ${params.q}` : "Catálogo de Productos",
        "numberOfItems": data.totalProducts,
        "itemListElement": data.products.map((product, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "url": `${process.env.NEXT_PUBLIC_BASE_URL}/productos/${product.slug}`,
        })),
    };

    // 5. DEFINICIÓN DE BREADCRUMBS (el inicio lo añade el componente Breadcrumbs)
    const breadcrumbs = [{ label: "Catálogo", href: "/catalogo" }];
    if (params.category) {
        breadcrumbs.push({ label: params.category, href: `/search?category=${params.category}` });
    }

    return (
        <>
            {/* Inyección de Schema.org */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
            />

            <StoreSection className="min-h-[60vh]">
                <PageHeader
                    breadcrumbs={breadcrumbs}
                    title={params.q ? `Resultados para "${params.q}"` : "Ver catálogo"}
                    meta={data.totalProducts > 0 ? `${data.totalProducts} productos encontrados` : undefined}
                />

                {data.products.length > 0 ? (
                    <div className="flex flex-col gap-12">
                        <ProductGrid>
                            {data.products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </ProductGrid>

                        {/* Paginación con links reales (SEO) */}
                        <div className="flex justify-center border-t border-[var(--color-border-subtle)] pt-8">
                            <Pagination
                                pathname="/search"
                                currentPage={data.currentPage}
                                totalPages={data.totalPages}
                                limit={24}
                            />
                        </div>
                    </div>
                ) : (
                    <EmptyState
                        icon={<SearchX className="h-6 w-6" />}
                        title="No encontramos lo que buscas"
                        description="Prueba ajustando los filtros o revisando la ortografía de tu búsqueda."
                    />
                )}
            </StoreSection>
        </>
    );
}
