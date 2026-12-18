import { Skeleton } from "@/components/ui/skeleton";
import StoreSection from "@/components/store/StoreSection";

export default function Loading() {
    return (
        <StoreSection className="min-h-[60vh]">
            <div className="mb-8 flex flex-col gap-3 pb-6">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-9 w-64" />
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
                {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--store-border)] p-6">
                        <Skeleton className="h-24 w-24 rounded-full" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                ))}
            </div>
        </StoreSection>
    );
}
