import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type TableSkeletonProps = {
    rows?: number;
    columns?: number;
};

/** Skeleton de una tabla de datos: encabezado y filas con la misma estructura que el listado real. */
export function TableSkeleton({ rows = 8, columns = 6 }: TableSkeletonProps) {
    return (
        <div className="rounded-md border overflow-x-auto" aria-busy="true">
            <Table>
                <TableHeader>
                    <TableRow>
                        {Array.from({ length: columns }).map((_, i) => (
                            <TableHead key={i}>
                                <Skeleton className="h-4 w-20" />
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Array.from({ length: rows }).map((_, r) => (
                        <TableRow key={r}>
                            {Array.from({ length: columns }).map((_, c) => (
                                <TableCell key={c}>
                                    <Skeleton className={c === 0 ? "h-9 w-full max-w-[220px]" : "h-4 w-full max-w-[100px]"} />
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
