// File: frontend/components/home/ProductosNuevos.tsx

import { getNewProducts } from "@/src/services/products";
import StoreSection from "@/components/store/StoreSection";
import ClientCarouselProductosNuevos from "./ClientCarouselProductosNuevos";

export default async function ProductosNuevos() {
    const newProducts = await getNewProducts();

    if (!newProducts || newProducts.products.length === 0) return null;

    return (
        <StoreSection>
            <ClientCarouselProductosNuevos products={newProducts.products} />
        </StoreSection>
    );
}
