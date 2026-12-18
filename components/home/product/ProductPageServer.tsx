// app/productos/[slug]/ProductPageServer.tsx
import ProductDetails from '@/components/home/product/ProductDetails';
import ProductosRelated from '@/components/home/product/ProductosRelated';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import RecentViewed from '@/components/home/product/RecentViewed';
import StoreContainer from '@/components/store/StoreContainer';
import EmptyState from '@/components/store/EmptyState';
import type { ProductWithCategoryResponse } from '@/src/schemas';
import { routes } from "@/lib/routes";

type Props = {
    producto: ProductWithCategoryResponse;
};

export default async function ProductPageServer({ producto }: Props) {

    if (!producto) {
        return (
            <StoreContainer className="py-24">
                <EmptyState
                    title="Producto no encontrado"
                    description="El producto que buscas no existe o ha sido retirado."
                />
            </StoreContainer>
        );
    }

    const breadcrumbSegments = [
        { label: "Catálogo", href: routes.catalog() }
    ];

    // 1. Agregar Categoría
    if (producto.categoria && typeof producto.categoria === 'object') {
        breadcrumbSegments.push({
            label: producto.categoria.nombre,
            href: routes.catalog({ category: producto.categoria.slug })
        });
    }

    // 2. Agregar Marca (acumulando categoría si existe)
    if (producto.brand && typeof producto.brand === 'object') {
        breadcrumbSegments.push({
            label: producto.brand.nombre,
            href: routes.catalog({
                category: typeof producto.categoria === 'object' ? producto.categoria.slug : undefined,
                brand: producto.brand.slug
            })
        });
    }

    // 3. Agregar Línea (acumulando anteriores)
    if (producto.line && typeof producto.line === 'object') {
        breadcrumbSegments.push({
            label: producto.line.nombre,
            href: routes.catalog({
                category: typeof producto.categoria === 'object' ? producto.categoria.slug : undefined,
                brand: typeof producto.brand === 'object' ? producto.brand.slug : undefined,
                line: producto.line.slug
            })
        });
    }

    return (
        <>
            {/* Título oculto para SEO (H1 debe ser único y descriptivo) */}
            <h1 className="sr-only">
                {producto.nombre} - S&C Mobile, tu tienda de confianza en Cañete para celulares y accesorios
            </h1>

            <StoreContainer as="section" className="pt-4 md:pt-6 pb-6 md:pb-8">
                <Breadcrumbs
                    items={breadcrumbSegments}
                    current={producto.nombre}
                    className="px-0 mb-6 md:mb-8"
                />

                <ProductDetails producto={producto} />
            </StoreContainer>

            {/* Productos relacionados (StoreSection propia) */}
            <ProductosRelated slug={producto.slug} />

            {/* Vistos recientemente (StoreSection propia, Client Component) */}
            <RecentViewed currentProduct={producto} />
        </>
    );
}
