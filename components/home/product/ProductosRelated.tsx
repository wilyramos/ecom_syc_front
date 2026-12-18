import ProductCard from "./ProductCard";
import { getProductsRelated } from "@/src/services/products";
import SectionHeader from "@/components/store/SectionHeader";
import ProductGrid from "@/components/store/ProductGrid";
import StoreSection from "@/components/store/StoreSection";

export default async function ProductosRelated({ slug }: { slug: string }) {
    const productsRelated = await getProductsRelated(slug);

    if (!productsRelated || productsRelated.length === 0) {
        return null;
    }

    return (
        <StoreSection>
            <SectionHeader title="Productos relacionados" actionHref="/catalogo" />

            <ProductGrid>
                {productsRelated.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                ))}
            </ProductGrid>
        </StoreSection>
    );
}
