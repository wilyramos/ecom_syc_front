// File: frontend/components/store/ProductGridSkeleton.tsx
// Skeleton de la grilla de productos. Replica las mismas columnas y espacios que ProductGrid.

import { Skeleton } from "@/components/ui/skeleton";
import ProductGrid from "./ProductGrid";

type ProductGridSkeletonProps = {
    count?: number;
    variant?: "full" | "withSidebar";
};

export default function ProductGridSkeleton({ count = 8, variant = "full" }: ProductGridSkeletonProps) {
    return (
        <ProductGrid variant={variant}>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="flex flex-col gap-3">
                    <Skeleton className="aspect-square w-full rounded-xl" />
                    <div className="space-y-2 px-1">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="mt-2 h-5 w-20" />
                    </div>
                </div>
            ))}
        </ProductGrid>
    );
}
