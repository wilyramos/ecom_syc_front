import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CardGridSkeleton } from "@/components/skeletons/card-grid-skeleton";
import { FormSkeleton } from "@/components/skeletons/form-skeleton";
import { TableSkeleton } from "@/components/skeletons/table-skeleton";

export type AdminPageSkeletonVariant = "dashboard" | "list" | "form" | "detail" | "report";

type AdminPageSkeletonProps = {
    variant?: AdminPageSkeletonVariant;
    /** Columnas de la tabla cuando variant="list" */
    columns?: number;
};

// Filas por sección del dashboard: Operación, Catálogo, Marketing, Gestión.
const DASHBOARD_SECTIONS = [3, 3, 2, 3];

/** Skeleton del dashboard: replica las secciones con filas de acceso. */
function DashboardSkeleton() {
    return (
        <div className="grid gap-8 lg:grid-cols-2">
            {DASHBOARD_SECTIONS.map((rows, i) => (
                <div key={i} className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                        <Skeleton className="size-2 rounded-full" />
                        <Skeleton className="h-4 w-24" />
                    </div>
                    <div className="grid gap-2">
                        {Array.from({ length: rows }).map((_, j) => (
                            <div key={j} className="flex items-center gap-4 rounded-xl border bg-card p-4">
                                <Skeleton className="size-10 rounded-lg" />
                                <div className="flex flex-1 flex-col gap-2">
                                    <Skeleton className="h-4 w-32" />
                                    <Skeleton className="h-3 w-48 max-w-full" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

/**
 * Skeleton de página del admin. Replica la forma de la pantalla real
 * (cabecera con migas y título, y el cuerpo según el tipo de página).
 * Se usa en los loading.tsx de cada ruta para que la transición no salte.
 */
export function AdminPageSkeleton({ variant = "list", columns = 6 }: AdminPageSkeletonProps) {
    return (
        <div role="status" aria-live="polite" className="flex w-full flex-col gap-6">
            <span className="sr-only">Cargando…</span>

            {/* Cabecera: migas, título, descripción y acciones */}
            <div className="flex flex-col gap-3">
                <Skeleton className="h-4 w-40" />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col gap-2">
                        <Skeleton className="h-8 w-64" />
                        <Skeleton className="h-4 w-80 max-w-full" />
                    </div>
                    <div className="flex gap-2">
                        <Skeleton className="h-9 w-24" />
                        <Skeleton className="h-9 w-32" />
                    </div>
                </div>
            </div>

            {variant === "dashboard" && <DashboardSkeleton />}

            {variant === "list" && (
                <div className="flex flex-col gap-4">
                    <Card>
                        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="flex flex-col gap-2">
                                    <Skeleton className="h-4 w-20" />
                                    <Skeleton className="h-9 w-full" />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <TableSkeleton columns={columns} />
                    <div className="flex justify-center gap-2 pt-2">
                        <Skeleton className="size-9" />
                        <Skeleton className="size-9" />
                        <Skeleton className="size-9" />
                    </div>
                </div>
            )}

            {variant === "form" && <FormSkeleton />}

            {variant === "detail" && (
                <div className="flex flex-col gap-6">
                    <div className="grid gap-4 md:grid-cols-3">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <Card key={i}>
                                <CardHeader>
                                    <Skeleton className="h-5 w-24" />
                                </CardHeader>
                                <CardContent className="flex flex-col gap-2">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-3/4" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    <TableSkeleton rows={4} columns={4} />
                </div>
            )}

            {variant === "report" && (
                <div className="flex flex-col gap-6">
                    <CardGridSkeleton count={4} columns="grid-cols-2 lg:grid-cols-4" />
                    <div className="grid gap-4 lg:grid-cols-2">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <Card key={i}>
                                <CardHeader>
                                    <Skeleton className="h-5 w-40" />
                                </CardHeader>
                                <CardContent>
                                    <Skeleton className="h-64 w-full" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

/** Skeleton del contenido de un reporte (sin cabecera), para usarlo como fallback de Suspense dentro de una página. */
export function ReportContentSkeleton() {
    return (
        <div role="status" aria-live="polite" aria-busy="true" className="flex flex-col gap-6">
            <span className="sr-only">Cargando reporte…</span>
            <CardGridSkeleton count={4} columns="grid-cols-2 lg:grid-cols-4" />
            <div className="grid gap-4 lg:grid-cols-2">
                {Array.from({ length: 2 }).map((_, i) => (
                    <Card key={i}>
                        <CardHeader>
                            <Skeleton className="h-5 w-40" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-64 w-full" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}