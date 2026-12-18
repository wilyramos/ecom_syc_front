import { Skeleton } from "@/components/ui/skeleton";
import StoreSection from "@/components/store/StoreSection";

/** Skeleton de la ficha de producto: galería a la izquierda, información y compra a la derecha. */
export default function ProductDetailSkeleton() {
    return (
        <StoreSection>
            <div role="status" aria-live="polite" aria-busy="true" className="grid gap-8 lg:grid-cols-2">
                <span className="sr-only">Cargando producto…</span>
                <div className="flex flex-col gap-3">
                    <Skeleton className="aspect-square w-full rounded-xl" />
                    <div className="flex gap-2">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <Skeleton key={i} className="size-16 rounded-md" />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-9 w-3/4" />
                    <Skeleton className="h-6 w-28" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <div className="flex flex-col gap-2 pt-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-11 w-full rounded-full" />
                    </div>
                </div>
            </div>
        </StoreSection>
    );
}
