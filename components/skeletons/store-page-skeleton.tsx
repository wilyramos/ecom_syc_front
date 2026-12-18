import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import StoreSection from "@/components/store/StoreSection";

/** Skeleton genérico de página de la tienda: migas, título y bloque de contenido. */
export default function StorePageSkeleton() {
    return (
        <StoreSection>
            <div role="status" aria-live="polite" aria-busy="true" className="flex flex-col gap-8">
                <span className="sr-only">Cargando…</span>
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-9 w-72 max-w-full md:w-96" />
                    <Skeleton className="h-4 w-80 max-w-full" />
                </div>
                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="flex flex-col gap-6 lg:col-span-2">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <Card key={i}>
                                <CardHeader>
                                    <Skeleton className="h-5 w-40" />
                                </CardHeader>
                                <CardContent className="flex flex-col gap-3">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-5/6" />
                                    <Skeleton className="h-4 w-2/3" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    <Card className="h-fit">
                        <CardContent className="flex flex-col gap-4 pt-6">
                            <Skeleton className="h-5 w-32" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </StoreSection>
    );
}
