import type { ReactNode } from "react";
import { Table, TableBody, TableCaption, TableCell, TableRow } from "@/components/ui/table";

export type KeyValueRow = { label: ReactNode; value: ReactNode };

type KeyValueTableProps = {
    rows: KeyValueRow[];
    /** Título de la tabla (se muestra como caption accesible y visible) */
    title?: ReactNode;
};

/** Tabla de dos columnas etiqueta/valor (especificaciones, datos físicos, resúmenes). Basada en Table de shadcn/ui. */
export function KeyValueTable({ rows, title }: KeyValueTableProps) {
    return (
        <div className="overflow-hidden rounded-xl border">
            <Table>
                {title && <TableCaption className="mt-0 border-b py-3 text-left text-sm font-semibold text-foreground">{title}</TableCaption>}
                <TableBody>
                    {rows.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell className="w-[40%] text-muted-foreground">{row.label}</TableCell>
                            <TableCell className="w-[60%] font-medium">{row.value}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
