import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type CardGridSkeletonProps = {
    count?: number;
    columns?: string;
};

/** Skeleton de una cuadrícula de tarjetas (accesos rápidos, KPIs, resúmenes). */
export function CardGridSkeleton({ count = 8, columns = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" }: CardGridSkeletonProps) {
    return (
        <div className={`grid gap-4 ${columns}`} aria-busy="true">
            {Array.from({ length: count }).map((_, i) => (
                <Card key={i}>
                    <CardContent className="flex flex-col items-center gap-3 py-6">
                        <Skeleton className="size-8 rounded-md" />
                        <Skeleton className="h-4 w-24" />
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
