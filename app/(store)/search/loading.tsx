// File: frontend/app/%28store%29/search/loading.tsx
import { Skeleton } from "@/components/ui/skeleton";
import StoreSection from "@/components/store/StoreSection";
import ProductGridSkeleton from "@/components/store/ProductGridSkeleton";

export default function SearchLoading() {
    return (
        <StoreSection>
            {/* Cabecera: migas + título + contador */}
            <div className="mb-8 flex flex-col gap-3 pb-6">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-9 w-72 md:w-96" />
                <Skeleton className="h-3 w-32" />
            </div>

            <div className="flex flex-col gap-12">
                <ProductGridSkeleton />
                <div className="flex justify-center gap-2 border-t border-[var(--color-border-subtle)] pt-8">
                    <Skeleton className="h-10 w-10" />
                    <Skeleton className="h-10 w-10" />
                    <Skeleton className="h-10 w-10" />
                </div>
            </div>
        </StoreSection>
    );
}
