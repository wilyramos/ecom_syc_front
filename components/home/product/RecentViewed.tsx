"use client";

/* File: components/home/product/RecentViewed.tsx */
import { useEffect } from "react";
import { useRecentlyViewedStore } from "@/src/store/useRecentlyViewedStore";
import ProductCard from "./ProductCard";
import type { ProductWithCategoryResponse } from "@/src/schemas";
import StoreSection from "@/components/store/StoreSection";
import SectionHeader from "@/components/store/SectionHeader";
import ProductGrid from "@/components/store/ProductGrid";

export default function RecentViewed({ currentProduct }: { currentProduct: ProductWithCategoryResponse }) {
    const { history, addProduct } = useRecentlyViewedStore();

    useEffect(() => {
        if (currentProduct) {
            addProduct(currentProduct);
        }
    }, [currentProduct, addProduct]);

    // Excluir el producto actual de la lista
    const displayProducts = history.filter((p) => p.slug !== currentProduct.slug);

    if (displayProducts.length === 0) return null;

    return (
        <StoreSection className="border-t border-[var(--color-border-subtle)]">
            <SectionHeader title="Vistos recientemente" />

            <ProductGrid>
                {displayProducts.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                ))}
            </ProductGrid>
        </StoreSection>
    );
}
