import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type FormSkeletonProps = {
    sections?: number;
    fieldsPerSection?: number;
};

/** Skeleton de un formulario: tarjetas de sección con campos etiquetados. */
export function FormSkeleton({ sections = 3, fieldsPerSection = 4 }: FormSkeletonProps) {
    return (
        <div className="flex flex-col gap-6" aria-busy="true">
            {Array.from({ length: sections }).map((_, s) => (
                <Card key={s}>
                    <CardHeader>
                        <Skeleton className="h-5 w-48" />
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {Array.from({ length: fieldsPerSection }).map((_, f) => (
                            <div key={f} className="flex flex-col gap-2">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-9 w-full" />
                            </div>
                        ))}
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
