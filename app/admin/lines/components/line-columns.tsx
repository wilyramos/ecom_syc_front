"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";
import { ProductLine } from "@/src/schemas/line.schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ExportColumn } from "@/components/data-table";

interface ColumnActions {
    onEdit: (line: ProductLine) => void;
    onDelete: (id: string) => void;
}

/** Columnas de líneas de producto. Las acciones se inyectan desde el padre. */
export const getColumns = ({ onEdit, onDelete }: ColumnActions): ColumnDef<ProductLine>[] => [
    {
        accessorKey: "nombre",
        header: "Nombre",
        meta: { label: "Nombre" },
        cell: ({ row }) => <span className="font-medium">{row.original.nombre}</span>,
    },
    {
        accessorKey: "slug",
        header: "Slug",
        meta: { label: "Slug" },
        enableSorting: false,
        cell: ({ row }) => <span className="text-muted-foreground">{row.original.slug}</span>,
    },
    {
        id: "brand",
        accessorFn: (row) => row.brand?.nombre ?? "",
        header: "Marca",
        meta: { label: "Marca" },
        cell: ({ row }) => <span>{row.original.brand?.nombre ?? "—"}</span>,
    },
    {
        id: "category",
        accessorFn: (row) => row.category?.nombre ?? "",
        header: "Categoría",
        meta: { label: "Categoría" },
        cell: ({ row }) => <span>{row.original.category?.nombre || "—"}</span>,
    },
    {
        id: "estado",
        accessorFn: (row) => (row.isActive ? "activo" : "inactivo"),
        header: "Estado",
        meta: { label: "Estado" },
        cell: ({ row }) => (
            <Badge variant={row.original.isActive ? "default" : "destructive"}>
                {row.original.isActive ? "Activo" : "Inactivo"}
            </Badge>
        ),
    },
    {
        id: "actions",
        enableHiding: false,
        enableSorting: false,
        meta: { label: "Acciones", align: "right" },
        header: () => <span className="sr-only">Acciones</span>,
        cell: ({ row }) => {
            const line = row.original;
            return (
                <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon-sm" aria-label={`Editar ${line.nombre}`} onClick={() => onEdit(line)}>
                        <Pencil />
                    </Button>
                    <Button variant="ghost" size="icon-sm" aria-label={`Eliminar ${line.nombre}`} onClick={() => onDelete(line._id)}>
                        <Trash2 className="text-destructive" />
                    </Button>
                </div>
            );
        },
    },
];

/** Columnas exportables (sin acciones). */
export const lineExportColumns: ExportColumn<ProductLine>[] = [
    { header: "Nombre", accessor: (l) => l.nombre },
    { header: "Slug", accessor: (l) => l.slug },
    { header: "Marca", accessor: (l) => l.brand?.nombre ?? "" },
    { header: "Categoría", accessor: (l) => l.category?.nombre ?? "" },
    { header: "Activo", accessor: (l) => (l.isActive ? "Sí" : "No") },
];
