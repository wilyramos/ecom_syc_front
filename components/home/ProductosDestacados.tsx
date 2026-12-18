// File: frontend/components/home/ProductosDestacados.tsx

import { getDestacadosProducts } from "@/src/services/products";
import ProductCard from "./product/ProductCard";
import StoreSection from "@/components/store/StoreSection";
import SectionHeader from "@/components/store/SectionHeader";
import ProductGrid from "@/components/store/ProductGrid";

export default async function ProductosDestacados() {
    const destacados = await getDestacadosProducts();
    const productos = destacados?.products ?? [];

    if (!productos.length) return null;

    return (
        <StoreSection>
            <SectionHeader title="Seleccionados" actionHref="/catalogo" />

            <ProductGrid>
                {productos.slice(0, 8).map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </ProductGrid>
        </StoreSection>
    );
}
