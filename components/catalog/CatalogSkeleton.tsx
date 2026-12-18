// File: frontend/components/catalog/CatalogSkeleton.tsx
import { Skeleton } from "@/components/ui/skeleton";
import StoreContainer from "@/components/store/StoreContainer";
import ProductGridSkeleton from "@/components/store/ProductGridSkeleton";

export default function CatalogSkeleton() {
    return (
        <StoreContainer as="section" className="pb-16 md:pb-20 pt-2">
            {/* Cabecera: migas, título, contador */}
            <div className="flex flex-col gap-3 pb-6 md:pb-8">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-9 w-72 md:w-96" />
                <Skeleton className="h-3 w-28" />
            </div>

            <div className="flex flex-col gap-10 lg:flex-row xl:gap-14">
                {/* Filtros (escritorio) */}
                <aside className="hidden w-48 shrink-0 space-y-6 lg:block xl:w-56">
                    <Skeleton className="h-4 w-20" />
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="space-y-3">
                            <Skeleton className="h-3 w-24" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-4/5" />
                        </div>
                    ))}
                </aside>

                <div className="flex min-w-0 flex-1 flex-col gap-12">
                    <ProductGridSkeleton variant="withSidebar" />
                </div>
            </div>
        </StoreContainer>
    );
}
