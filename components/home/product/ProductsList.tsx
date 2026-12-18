import type { TProductsApiResponseWithFilters } from "@/src/schemas";
import ProductCard from "@/components/home/product/ProductCard";
import ProductGrid from "@/components/store/ProductGrid";
import EmptyState from "@/components/store/EmptyState";

export default function ProductosList({ products }: { products: TProductsApiResponseWithFilters["products"] }) {
    if (!products || products.length === 0) {
        return <EmptyState title="No hay productos disponibles" />;
    }

    return (
        <ProductGrid>
            {products.slice(0, 24).map((product) => (
                <ProductCard key={product._id} product={product} />
            ))}
        </ProductGrid>
    );
}
