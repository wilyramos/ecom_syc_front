// File: frontend/components/catalog/CatalogGrid.tsx
import type { TApiProduct } from "@/src/schemas/index";
import ProductCard from "../home/product/ProductCard";
import ProductGrid from "../store/ProductGrid";
import EmptyState from "../store/EmptyState";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SearchX, ShoppingBag } from "lucide-react";

interface Props {
    products: TApiProduct[];
    isFallback: boolean;
}

export default function CatalogGrid({ products, isFallback }: Props) {
    // CASO A: sin coincidencias exactas. El backend devuelve sugerencias (isFallback = true)
    if (isFallback) {
        return (
            <div className="flex flex-col gap-10 animate-in fade-in duration-700">
                <EmptyState
                    icon={<SearchX className="h-6 w-6" />}
                    title="No encontramos coincidencias exactas"
                    description="Intenta ajustar tus filtros, eliminar la selección de línea o buscar términos más generales."
                    action={
                        <Button asChild className="rounded-full px-6">
                            <Link href="/catalogo">Ver todo el catálogo</Link>
                        </Button>
                    }
                />

                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                        <span className="h-px flex-1 bg-[var(--color-border-subtle)]" aria-hidden="true" />
                        <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-tertiary)]">
                            Podría interesarte
                        </span>
                        <span className="h-px flex-1 bg-[var(--color-border-subtle)]" aria-hidden="true" />
                    </div>

                    <ProductGrid variant="withSidebar">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </ProductGrid>
                </div>
            </div>
        );
    }

    // CASO B: no hay productos (ni siquiera fallback)
    if (!products || products.length === 0) {
        return (
            <EmptyState
                icon={<ShoppingBag className="h-6 w-6" />}
                title="No hay productos disponibles"
                description="Vuelve a intentarlo más tarde."
            />
        );
    }

    return (
        <ProductGrid variant="withSidebar">
            {products.map((product) => (
                <ProductCard key={product._id} product={product} />
            ))}
        </ProductGrid>
    );
}
